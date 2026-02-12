using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 

namespace Acceloka.Infrastructure.Migrations
{
    public partial class InitialCreate : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "BookedTickets",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BookingDate = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BookedTickets", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Tickets",
                columns: table => new
                {
                    Code = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CategoryName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    EventDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Price = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Quota = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Tickets", x => x.Code);
                });

            migrationBuilder.CreateTable(
                name: "BookedTicketDetails",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BookedTicketId = table.Column<int>(type: "int", nullable: false),
                    TicketCode = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Quantity = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BookedTicketDetails", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BookedTicketDetails_BookedTickets_BookedTicketId",
                        column: x => x.BookedTicketId,
                        principalTable: "BookedTickets",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_BookedTicketDetails_Tickets_TicketCode",
                        column: x => x.TicketCode,
                        principalTable: "Tickets",
                        principalColumn: "Code",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "Tickets",
                columns: new[] { "Code", "CategoryName", "EventDate", "Name", "Price", "Quota" },
                values: new object[,]
                {
                    { "C001", "Cinema", new DateTime(2026, 2, 16, 18, 44, 7, 87, DateTimeKind.Local).AddTicks(3925), "Ironman CGV", 50000m, 100 },
                    { "H001", "Hotel", new DateTime(2026, 2, 21, 18, 44, 7, 87, DateTimeKind.Local).AddTicks(9526), "Ibis Hotel Jakarta 21-23", 50000000m, 76 },
                    { "TD001", "Transportasi Darat", new DateTime(2026, 2, 13, 18, 44, 7, 87, DateTimeKind.Local).AddTicks(9517), "Bus Jawa-Sumatra", 250000m, 50 }
                });

            migrationBuilder.CreateIndex(
                name: "IX_BookedTicketDetails_BookedTicketId",
                table: "BookedTicketDetails",
                column: "BookedTicketId");

            migrationBuilder.CreateIndex(
                name: "IX_BookedTicketDetails_TicketCode",
                table: "BookedTicketDetails",
                column: "TicketCode");
        }
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "BookedTicketDetails");

            migrationBuilder.DropTable(
                name: "BookedTickets");

            migrationBuilder.DropTable(
                name: "Tickets");
        }
    }
}
