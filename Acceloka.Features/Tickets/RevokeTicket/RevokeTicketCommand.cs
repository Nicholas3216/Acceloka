using MediatR;

namespace Acceloka.Features.Tickets.RevokeTicket;

public class RevokeTicketCommand : IRequest<List<RevokeTicketResponse>>
{
    public int BookedTicketId { get; set; }
    public string TicketCode { get; set; } = string.Empty;
    public int Qty { get; set; }
}