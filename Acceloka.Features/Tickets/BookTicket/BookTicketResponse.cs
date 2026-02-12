namespace Acceloka.Features.Tickets.BookTicket;

public class BookTicketResponse
{
    public decimal PriceSummary { get; set; }

    public List<CategorySummaryResponse> TicketsPerCategories { get; set; } = new();
}

public class CategorySummaryResponse
{
    public string CategoryName { get; set; } = string.Empty; 


    public decimal SummaryPrice { get; set; }

    public List<BookedTicketItemResponse> Tickets { get; set; } = new();
}

public class BookedTicketItemResponse
{
    public string TicketCode { get; set; } = string.Empty;
    public string TicketName { get; set; } = string.Empty;

    public decimal Price { get; set; }
}