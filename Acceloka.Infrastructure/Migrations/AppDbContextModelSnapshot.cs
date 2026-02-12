using System;
using Acceloka.Infrastructure;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

#nullable disable

namespace Acceloka.Infrastructure.Migrations
{
    [DbContext(typeof(AppDbContext))]
    partial class AppDbContextModelSnapshot : ModelSnapshot
    {
        protected override void BuildModel(ModelBuilder modelBuilder)
        {
#pragma warning disable 612, 618
            modelBuilder
                .HasAnnotation("ProductVersion", "9.0.13")
                .HasAnnotation("Relational:MaxIdentifierLength", 128);

            SqlServerModelBuilderExtensions.UseIdentityColumns(modelBuilder);

            modelBuilder.Entity("Acceloka.Domain.BookedTicket", b =>
                {
                    b.Property<int>("Id")
                        .ValueGeneratedOnAdd()
                        .HasColumnType("int");

                    SqlServerPropertyBuilderExtensions.UseIdentityColumn(b.Property<int>("Id"));

                    b.Property<DateTime>("BookingDate")
                        .HasColumnType("datetime2");

                    b.Property<decimal>("TotalPrice")
                        .HasColumnType("decimal(18,2)");

                    b.HasKey("Id");

                    b.ToTable("BookedTickets");
                });

            modelBuilder.Entity("Acceloka.Domain.BookedTicketDetail", b =>
                {
                    b.Property<int>("Id")
                        .ValueGeneratedOnAdd()
                        .HasColumnType("int");

                    SqlServerPropertyBuilderExtensions.UseIdentityColumn(b.Property<int>("Id"));

                    b.Property<int>("BookedTicketId")
                        .HasColumnType("int");

                    b.Property<int>("Quantity")
                        .HasColumnType("int");

                    b.Property<string>("TicketCode")
                        .IsRequired()
                        .HasColumnType("nvarchar(450)");

                    b.HasKey("Id");

                    b.HasIndex("BookedTicketId");

                    b.HasIndex("TicketCode");

                    b.ToTable("BookedTicketDetails");
                });

            modelBuilder.Entity("Acceloka.Domain.Ticket", b =>
                {
                    b.Property<string>("Code")
                        .HasColumnType("nvarchar(450)");

                    b.Property<string>("CategoryName")
                        .IsRequired()
                        .HasColumnType("nvarchar(max)");

                    b.Property<DateTime>("EventDate")
                        .HasColumnType("datetime2");

                    b.Property<int>("Id")
                        .HasColumnType("int");

                    b.Property<string>("Name")
                        .IsRequired()
                        .HasColumnType("nvarchar(max)");

                    b.Property<decimal>("Price")
                        .HasColumnType("decimal(18,2)");

                    b.Property<int>("Quota")
                        .HasColumnType("int");

                    b.HasKey("Code");

                    b.ToTable("Tickets");

                    b.HasData(
                        new
                        {
                            Code = "C001",
                            CategoryName = "Cinema",
                            EventDate = new DateTime(2026, 3, 1, 12, 0, 0, 0, DateTimeKind.Unspecified),
                            Id = 1,
                            Name = "Ironman CGV",
                            Price = 50000m,
                            Quota = 100
                        },
                        new
                        {
                            Code = "TD001",
                            CategoryName = "Transportasi Darat",
                            EventDate = new DateTime(2026, 3, 2, 10, 0, 0, 0, DateTimeKind.Unspecified),
                            Id = 2,
                            Name = "Bus Jawa-Sumatra",
                            Price = 250000m,
                            Quota = 50
                        },
                        new
                        {
                            Code = "H001",
                            CategoryName = "Hotel",
                            EventDate = new DateTime(2026, 3, 10, 14, 0, 0, 0, DateTimeKind.Unspecified),
                            Id = 3,
                            Name = "Ibis Hotel Jakarta 21-23",
                            Price = 50000000m,
                            Quota = 76
                        });
                });

            modelBuilder.Entity("Acceloka.Domain.BookedTicketDetail", b =>
                {
                    b.HasOne("Acceloka.Domain.BookedTicket", "BookedTicket")
                        .WithMany("Details")
                        .HasForeignKey("BookedTicketId")
                        .OnDelete(DeleteBehavior.Cascade)
                        .IsRequired();

                    b.HasOne("Acceloka.Domain.Ticket", "Ticket")
                        .WithMany()
                        .HasForeignKey("TicketCode")
                        .OnDelete(DeleteBehavior.Cascade)
                        .IsRequired();

                    b.Navigation("BookedTicket");

                    b.Navigation("Ticket");
                });

            modelBuilder.Entity("Acceloka.Domain.BookedTicket", b =>
                {
                    b.Navigation("Details");
                });
#pragma warning restore 612, 618
        }
    }
}
