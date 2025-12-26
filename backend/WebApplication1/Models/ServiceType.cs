using System.ComponentModel.DataAnnotations.Schema;

namespace WebApplication1.Models
{
    public class ServiceType
    {
        [Column("id")]
        public long id { get; set; }

        [Column("name")]
        public string name { get; set; } = null!;

        [Column("description")]
        public string description { get; set; } = null!;

        public ICollection<Item> items { get; set; } = new List<Item>();
    }
}
