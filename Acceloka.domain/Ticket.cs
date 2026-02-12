namespace Acceloka.Domain;

public class Ticket
{
    public int Id { get; set; }
    public string Code { get; set; } = string.Empty; // Primary Key
    public string Name { get; set; } = string.Empty;
    public string CategoryName { get; set; } = string.Empty;
    public DateTime EventDate { get; set; }
    public decimal Price { get; set; }
    public int Quota { get; set; }
}