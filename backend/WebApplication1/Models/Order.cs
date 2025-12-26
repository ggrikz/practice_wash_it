using System.ComponentModel.DataAnnotations.Schema;

namespace WebApplication1.Models
{
    public class Order
    {
        public long id { get; set; }
        public long id_user { get; set; }
        public long id_address { get; set; }
        public long id_status { get; set; }

        public DateTime pickup_datetime { get; set; }
        public DateTime delivery_datetime { get; set; }

        public User user { get; set; } = null!;
        public Address address { get; set; } = null!;
        public OrderStatus status { get; set; }
        public ICollection<OrderItem> order_items { get; set; } = new List<OrderItem>();
    }
}
