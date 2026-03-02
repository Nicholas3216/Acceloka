namespace Acceloka.Features.Tickets.GetBookedTicket;

public class GetBookedTicketResponse
{
    public List<CategoryDetailResponse> Categories { get; set; } = new();
}

public class CategoryDetailResponse
{
    public int QtyPerCategory { get; set; } 
    public string CategoryName { get; set; } = string.Empty;
    public List<BookedTicketItemDetail> Tickets { get; set; } = new();
}

public class BookedTicketItemDetail
{
    public string TicketCode { get; set; } = string.Empty;
    public string TicketName { get; set; } = string.Empty;
    public string EventDate { get; set; } = string.Empty;
    public int Quantity { get; set; } = 0;
}