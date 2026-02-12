using MediatR;

namespace Acceloka.Features.Tickets.UpdateBooking;

public class UpdateBookingCommand : IRequest<List<UpdateBookingResponse>>
{
    public int BookingId { get; set; }
    public List<UpdateBookingTicketRequest> Tickets { get; set; } = new();
}

public class UpdateBookingTicketRequest
{
    public string TicketCode { get; set; } = string.Empty;
    public int NewQuantity { get; set; }
}