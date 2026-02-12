using Acceloka.Infrastructure;
using Acceloka.Domain;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace Acceloka.Features.Tickets.BookTicket;

public class BookTicketHandler : IRequestHandler<BookTicketRequest, BookTicketResponse>
{
    private readonly AppDbContext _context;

    public BookTicketHandler(AppDbContext context) => _context = context;

    public async Task<BookTicketResponse> Handle(BookTicketRequest request, CancellationToken cancellationToken)
    {
        var ticketCodes = request.Tickets.Select(x => x.TicketCode).ToList();
        var ticketsFromDb = await _context.Tickets
            .Where(t => ticketCodes.Contains(t.Code))
            .ToListAsync(cancellationToken);

        if (ticketsFromDb.Count != ticketCodes.Count)
            throw new Exception("One or more ticket codes are invalid.");

        decimal grandTotalPrice = 0;
        var booking = new BookedTicket
        {
            BookingDate = DateTime.Now,
            Details = new List<BookedTicketDetail>()
        };

        foreach (var requestedTicket in request.Tickets)
        {
            var dbTicket = ticketsFromDb.First(t => t.Code == requestedTicket.TicketCode);

            if (dbTicket.Quota < requestedTicket.Quantity)
                throw new Exception($"Insufficient quota for ticket: {dbTicket.Name}");

            dbTicket.Quota -= requestedTicket.Quantity;
            grandTotalPrice += dbTicket.Price * requestedTicket.Quantity;

            booking.Details.Add(new BookedTicketDetail
            {
                TicketCode = requestedTicket.TicketCode,
                Quantity = requestedTicket.Quantity
            });
        }

        booking.TotalPrice = grandTotalPrice;
        _context.BookedTickets.Add(booking);
        await _context.SaveChangesAsync(cancellationToken);

        var categoryGroups = ticketsFromDb
            .GroupBy(t => t.CategoryName)
            .Select(g => new CategorySummaryResponse
            {
                CategoryName = g.Key,
                SummaryPrice = g.Sum(t => {
                    var qty = request.Tickets.First(rt => rt.TicketCode == t.Code).Quantity;
                    return t.Price * qty;
                }),
                Tickets = g.Select(t => new BookedTicketItemResponse
                {
                    TicketCode = t.Code,
                    TicketName = t.Name,
                    Price = t.Price
                }).ToList()
            }).ToList();

        return new BookTicketResponse
        {
            PriceSummary = grandTotalPrice,
            TicketsPerCategories = categoryGroups
        };
    }
}