using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Acceloka.Infrastructure.Migrations
{
    public partial class SeedTicketsWithIds : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "Id",
                table: "Tickets",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.UpdateData(
                table: "Tickets",
                keyColumn: "Code",
                keyValue: "C001",
                column: "Id",
                value: 1);

            migrationBuilder.UpdateData(
                table: "Tickets",
                keyColumn: "Code",
                keyValue: "H001",
                column: "Id",
                value: 3);

            migrationBuilder.UpdateData(
                table: "Tickets",
                keyColumn: "Code",
                keyValue: "TD001",
                column: "Id",
                value: 2);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Id",
                table: "Tickets");
        }
    }
}
