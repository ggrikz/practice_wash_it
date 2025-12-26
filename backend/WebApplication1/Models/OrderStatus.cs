using System.ComponentModel.DataAnnotations.Schema;

namespace WebApplication1.Models
{
    public class OrderStatus
    {
        public long id { get; set; }
        public string name { get; set; } = null!;

        public ICollection<Order> orders { get; set; } = new List<Order>();
    }
}
