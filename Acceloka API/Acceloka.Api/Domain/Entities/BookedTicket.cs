using System.ComponentModel.DataAnnotations;

namespace Acceloka.Domain.Entities
{
    public class BookedTicket
    {
        public int Id { get; set; }
        public int TicketId { get; set; }

        public Ticket Ticket { get; set; } = null!;
        public int Quantity { get; set; }
        public DateTime BookedDate { get; set; } = DateTime.UtcNow;
    }
}
