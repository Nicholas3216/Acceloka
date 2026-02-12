using Acceloka.Domain;
using Microsoft.EntityFrameworkCore;

namespace Acceloka.Infrastructure;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Ticket> Tickets { get; set; }
    public DbSet<BookedTicket> BookedTickets { get; set; }
    public DbSet<BookedTicketDetail> BookedTicketDetails { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Ticket>()
            .Property(t => t.Price)
            .HasColumnType("decimal(18,2)");

        modelBuilder.Entity<Ticket>().HasKey(t => t.Code);
        modelBuilder.Entity<BookedTicket>().HasKey(b => b.Id);
        modelBuilder.Entity<BookedTicketDetail>().HasKey(d => d.Id);

        modelBuilder.Entity<BookedTicketDetail>()
            .HasOne(d => d.BookedTicket)
            .WithMany(b => b.Details)
            .HasForeignKey(d => d.BookedTicketId);

        modelBuilder.Entity<BookedTicketDetail>()
            .HasOne(d => d.Ticket)
            .WithMany()
            .HasForeignKey(d => d.TicketCode);

        modelBuilder.Entity<Ticket>().HasData(
            new Ticket
            {
                Id = 1,
                Code = "C001",
                Name = "Ironman CGV",
                CategoryName = "Cinema",
                Price = 50000,
                Quota = 100,
                EventDate = new DateTime(2026, 03, 01, 12, 0, 0) 
            },
            new Ticket
            {
                Id = 2,
                Code = "TD001",
                Name = "Bus Jawa-Sumatra",
                CategoryName = "Transportasi Darat",
                Price = 250000,
                Quota = 50,
                EventDate = new DateTime(2026, 03, 02, 10, 0, 0) 
            },
            new Ticket
            {
                Id = 3,
                Code = "H001",
                Name = "Ibis Hotel Jakarta 21-23",
                CategoryName = "Hotel",
                Price = 50000000,
                Quota = 76,
                EventDate = new DateTime(2026, 03, 10, 14, 0, 0) 
            }
        );
    }
}