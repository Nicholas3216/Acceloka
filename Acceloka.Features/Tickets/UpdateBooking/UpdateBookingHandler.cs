using Acceloka.Infrastructure;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace Acceloka.Features.Tickets.UpdateBooking;

public class UpdateBookingHandler : IRequestHandler<UpdateBookingCommand, List<UpdateBookingResponse>>
{
    private readonly AppDbContext _context;

    public UpdateBookingHandler(AppDbContext context) => _context = context;

    public async Task<List<UpdateBookingResponse>> Handle(UpdateBookingCommand request, CancellationToken cancellationToken)
    {
        var booking = await _context.BookedTickets
            .Include(b => b.Details)
            .FirstOrDefaultAsync(b => b.Id == request.BookingId, cancellationToken);

        if (booking == null)
            throw new Exception("Booked tiketId tidak terdaftar.");

        foreach (var requestedItem in request.Tickets)
        {
            if (requestedItem.NewQuantity < 1)
                throw new Exception($"Quantity untuk tiket {requestedItem.TicketCode} minimal 1.");

            var detail = booking.Details.FirstOrDefault(d => d.TicketCode == requestedItem.TicketCode);
            if (detail == null)
                throw new Exception($"Kode tiket {requestedItem.TicketCode} tidak terdaftar pada booking ini.");

            var masterTicket = await _context.Tickets
                .FirstOrDefaultAsync(t => t.Code == requestedItem.TicketCode, cancellationToken);

            int diff = requestedItem.NewQuantity - detail.Quantity;

            if (diff > masterTicket.Quota)
                throw new Exception($"Quantity untuk {masterTicket.Name} melebihi sisa quota yang tersedia.");

            // Update data
            masterTicket.Quota -= diff; 
            detail.Quantity = requestedItem.NewQuantity; 
        }

        await _context.SaveChangesAsync(cancellationToken);

        var result = await _context.BookedTicketDetails
            .Where(d => d.BookedTicketId == request.BookingId)
            .Join(_context.Tickets,
                d => d.TicketCode,
                t => t.Code,
                (d, t) => new UpdateBookingResponse
                {
                    TicketCode = d.TicketCode,
                    TicketName = t.Name,
                    CategoryName = t.CategoryName,
                    Quantity = d.Quantity
                })
            .ToListAsync(cancellationToken);

        return result;
    }
}