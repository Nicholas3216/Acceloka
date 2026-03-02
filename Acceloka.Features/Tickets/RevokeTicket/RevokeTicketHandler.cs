using Acceloka.Infrastructure;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace Acceloka.Features.Tickets.RevokeTicket;

public class RevokeTicketHandler : IRequestHandler<RevokeTicketCommand, List<RevokeTicketResponse>>
{
    private readonly AppDbContext _context;

    public RevokeTicketHandler(AppDbContext context) => _context = context;

    public async Task<List<RevokeTicketResponse>> Handle(RevokeTicketCommand request, CancellationToken cancellationToken)
    {
        var booking = await _context.BookedTickets
            .Include(b => b.Details)
            .FirstOrDefaultAsync(b => b.Id == request.BookedTicketId, cancellationToken);

        if (booking == null) throw new Exception("Booked tiketId tidak terdaftar");

        var detailToRevoke = booking.Details.FirstOrDefault(d => d.TicketCode == request.TicketCode);
        if (detailToRevoke == null) throw new Exception("Kode tiket tidak terdaftar");

        if (request.Qty > detailToRevoke.Quantity)
            throw new Exception("Qty harus <= sebanyak tiket yang sudah pernah di booking");

        var ticketMaster = await _context.Tickets.FirstAsync(t => t.Code == request.TicketCode, cancellationToken);

        var pricePerUnit = booking.TotalPrice / detailToRevoke.Quantity;
        detailToRevoke.Quantity -= request.Qty;
        ticketMaster.Quota += request.Qty;

        booking.TotalPrice -= request.Qty * pricePerUnit;

        if (detailToRevoke.Quantity == 0)
        {
            _context.BookedTicketDetails.Remove(detailToRevoke);
        }

        if (!booking.Details.Any(d => d.Quantity > 0 || _context.Entry(d).State != EntityState.Deleted))
        {
            _context.BookedTickets.Remove(booking);
        }

        await _context.SaveChangesAsync(cancellationToken);


        var remainingTickets = await _context.BookedTicketDetails
            .Where(d => d.BookedTicketId == request.BookedTicketId)
            .Join(_context.Tickets,
                detail => detail.TicketCode,
                ticket => ticket.Code,
                (detail, ticket) => new RevokeTicketResponse
                {
                    TicketCode = detail.TicketCode,
                    TicketName = ticket.Name,
                    Quantity = detail.Quantity,
                    CategoryName = ticket.CategoryName
                })
            .ToListAsync(cancellationToken);

        return remainingTickets; 
    }
}