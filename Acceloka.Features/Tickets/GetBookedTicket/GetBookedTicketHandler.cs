using Acceloka.Infrastructure;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace Acceloka.Features.Tickets.GetBookedTicket;

public class GetBookedTicketHandler : IRequestHandler<GetBookedTicketQuery, GetBookedTicketResponse>
{
    private readonly AppDbContext _context;

    public GetBookedTicketHandler(AppDbContext context) => _context = context;

    public async Task<GetBookedTicketResponse> Handle(GetBookedTicketQuery request, CancellationToken cancellationToken)
    {
        var booking = await _context.BookedTickets
            .Include(b => b.Details)
            .FirstOrDefaultAsync(b => b.Id == request.BookingId, cancellationToken);

        if (booking == null) return null;

        var ticketCodes = booking.Details.Select(d => d.TicketCode).ToList();
        var ticketMetadata = await _context.Tickets
            .Where(t => ticketCodes.Contains(t.Code))
            .ToListAsync(cancellationToken);

        var groupedCategories = booking.Details
            .Select(d => new
            {
                Detail = d,
                Meta = ticketMetadata.First(m => m.Code == d.TicketCode)
            })
            .GroupBy(x => x.Meta.CategoryName)
            .Select(g => new CategoryDetailResponse
            {
                CategoryName = g.Key,
                QtyPerCategory = g.Sum(x => x.Detail.Quantity), 
                Tickets = g.Select(x => new BookedTicketItemDetail
                {
                    TicketCode = x.Detail.TicketCode,
                    TicketName = x.Meta.Name,
                    EventDate = x.Meta.EventDate.ToString("dd-MM-yyyy HH:mm"), 
                    Quantity = x.Detail.Quantity
                }).ToList()
            }).ToList();

        return new GetBookedTicketResponse { Categories = groupedCategories };
    }
}