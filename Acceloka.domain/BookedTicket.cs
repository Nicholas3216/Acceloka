namespace Acceloka.Domain;

public class BookedTicket
{
    public int Id { get; set; }

    public DateTime BookingDate { get; set; }

    public decimal TotalPrice { get; set; }


    public List<BookedTicketDetail> Details { get; set; } = new();
}