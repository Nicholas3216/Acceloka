using Acceloka.Api;
using Microsoft.EntityFrameworkCore;
using Acceloka.Domain.Entities;  // ← ADD THIS
using Acceloka.Api.Models;

public class AccelokaDbContext : DbContext
{
    public AccelokaDbContext(DbContextOptions<AccelokaDbContext> options)
        : base(options)
    {
    }

    public DbSet<Category> Categories { get; set; }
    public DbSet<Ticket> Tickets { get; set; }           // ← ADD THIS
    public DbSet<BookedTicket> BookedTickets { get; set; } // ← ADD THIS
}
