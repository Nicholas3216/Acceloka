using System;

namespace Acceloka.Features.Tickets.GetAvailableTickets;

public class GetAvailableTicketsResponse
{
    public DateTime EventDate { get; set; }
    public int Quota { get; set; }
    public string TicketCode { get; set; } = string.Empty;
    public string TicketName { get; set; } = string.Empty;
    public string CategoryName { get; set; } = string.Empty;
    public decimal Price { get; set; }
}