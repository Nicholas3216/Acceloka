using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Acceloka.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class UpdateIbisPrice : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Tickets",
                keyColumn: "Code",
                keyValue: "H001",
                column: "Price",
                value: 500000m);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Tickets",
                keyColumn: "Code",
                keyValue: "H001",
                column: "Price",
                value: 50000000m);
        }
    }
}
