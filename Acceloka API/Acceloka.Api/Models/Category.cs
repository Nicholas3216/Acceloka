using System.ComponentModel.DataAnnotations;

namespace Acceloka.Api.Models
{
    public class Category
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; } = string.Empty;
    }
}
