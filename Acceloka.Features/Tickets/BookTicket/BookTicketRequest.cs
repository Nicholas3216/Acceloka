using MediatR;

namespace Acceloka.Features.Tickets.BookTicket;

public class BookTicketRequest : IRequest<BookTicketResponse>
{
    public List<BookingDetail> Tickets { get; set; } = new();
}

public class BookingDetail
{
    public string TicketCode { get; set; } = string.Empty;
    public int Quantity { get; set; }
}