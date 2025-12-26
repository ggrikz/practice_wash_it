using System.ComponentModel.DataAnnotations.Schema;

namespace WebApplication1.Models
{
    public class Address
    {
        [Column("id")]
        public long id { get; set; }

        [Column("id_user")]
        public long id_user { get; set; }

        [Column("street")]
        public string street { get; set; } = null!;

        [Column("house")]
        public string house { get; set; } = null!;

        [Column("apartment")]
        public string apartment { get; set; } = null!;

        [Column("comment")]
        public string comment { get; set; } = null!;

        // Навигация
        public User users { get; set; } = null!;
        public ICollection<Order> orders { get; set; } = new List<Order>();
    }
}
