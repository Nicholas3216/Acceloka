namespace Acceloka.Domain.Entities
{
    public class Ticket
    {
        public int Id { get; set; }
        public string CategoryName { get; set; } = string.Empty;
        public string TicketCode { get; set; } = string.Empty;
        public string TicketName { get; set; } = string.Empty;
        public DateTime EventDate { get; set; }
        public decimal Price { get; set; }
        public int Quota { get; set; }
        public int BookedQuantity { get; set; } = 0;

        public int RemainingQuota => Quota - BookedQuantity;
    }
}
