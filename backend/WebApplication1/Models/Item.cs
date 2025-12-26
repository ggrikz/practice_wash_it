using System.ComponentModel.DataAnnotations.Schema;

namespace WebApplication1.Models
{
    public class Item
    {
        public long id { get; set; }
        public string name { get; set; } = null!;
        public long id_category { get; set; }
        public long id_service_type { get; set; }
        public decimal price { get; set; }

        public Category categories { get; set; } = null!;
        public ServiceType service_types { get; set; } = null!;
        public ICollection<OrderItem> order_items { get; set; } = new List<OrderItem>();
    }
}
