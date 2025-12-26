using System.ComponentModel.DataAnnotations.Schema;

namespace WebApplication1.Models
{
    public class Category
    {
        public long id { get; set; }

        public string name { get; set; } = null!;

        public string description { get; set; } = null!;

        public ICollection<Item> items { get; set; } = new List<Item>();
    }
}
