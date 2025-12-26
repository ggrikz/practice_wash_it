using System.ComponentModel.DataAnnotations.Schema;

namespace WebApplication1.Models
{
    public class OrderItem
    {
        public long id { get; set; }
        public long id_order { get; set; }
        public long id_item { get; set; }
        public int quantity { get; set; }

        public Order orders { get; set; } = null!;
        public Item items { get; set; } = null!;
    }
}
