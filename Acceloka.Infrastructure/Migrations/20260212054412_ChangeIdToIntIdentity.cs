using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Acceloka.Infrastructure.Migrations
{
    public partial class ChangeIdToIntIdentity : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<decimal>(
                name: "TotalPrice",
                table: "BookedTickets",
                type: "decimal(18,2)",
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.UpdateData(
                table: "Tickets",
                keyColumn: "Code",
                keyValue: "C001",
                column: "EventDate",
                value: new DateTime(2026, 3, 1, 12, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.UpdateData(
                table: "Tickets",
                keyColumn: "Code",
                keyValue: "H001",
                column: "EventDate",
                value: new DateTime(2026, 3, 10, 14, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.UpdateData(
                table: "Tickets",
                keyColumn: "Code",
                keyValue: "TD001",
                column: "EventDate",
                value: new DateTime(2026, 3, 2, 10, 0, 0, 0, DateTimeKind.Unspecified));
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "TotalPrice",
                table: "BookedTickets");

            migrationBuilder.UpdateData(
                table: "Tickets",
                keyColumn: "Code",
                keyValue: "C001",
                column: "EventDate",
                value: new DateTime(2026, 2, 16, 18, 44, 7, 87, DateTimeKind.Local).AddTicks(3925));

            migrationBuilder.UpdateData(
                table: "Tickets",
                keyColumn: "Code",
                keyValue: "H001",
                column: "EventDate",
                value: new DateTime(2026, 2, 21, 18, 44, 7, 87, DateTimeKind.Local).AddTicks(9526));

            migrationBuilder.UpdateData(
                table: "Tickets",
                keyColumn: "Code",
                keyValue: "TD001",
                column: "EventDate",
                value: new DateTime(2026, 2, 13, 18, 44, 7, 87, DateTimeKind.Local).AddTicks(9517));
        }
    }
}
