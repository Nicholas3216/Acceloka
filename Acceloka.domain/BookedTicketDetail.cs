namespace Acceloka.Domain;

public class BookedTicketDetail
{
    public int Id { get; set; } // Primary Key

    public int BookedTicketId { get; set; } 
    public BookedTicket? BookedTicket { get; set; }

    public string TicketCode { get; set; } = string.Empty; // Foreign Key
    public Ticket? Ticket { get; set; }

    public int Quantity { get; set; }
}