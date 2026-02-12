using MediatR;

namespace Acceloka.Features.Tickets.GetBookedTicket;

public class GetBookedTicketQuery : IRequest<GetBookedTicketResponse>
{
    public int BookingId { get; set; }
}