using MediatR;

namespace Acceloka.Features.Tickets.GetAvailableTickets;

public class GetAvailableTicketsQuery : IRequest <List<GetAvailableTicketsResponse>>
{
    public string? CategoryName { get; set; }
    public string? TicketCode { get; set; }
    public string? TicketName { get; set; }
    public decimal? MaxPrice { get; set; } 
    public DateTime? MinEventDate { get; set; }
    public DateTime? MaxEventDate { get; set; }

    public string? OrderBy { get; set; } = "TicketCode"; 
    public string? OrderState { get; set; } = "asc"; 
}