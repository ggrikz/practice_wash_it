using System.ComponentModel.DataAnnotations.Schema;

namespace WebApplication1.Models
{
    public class User
    {
        public long id { get; set; }
        public string full_name { get; set; } = null!;
        public string email { get; set; } = null!;
        public string phone { get; set; } = null!;
        public string password { get; set; } = null!;

        // Навигация
        public ICollection<Address> addresses { get; set; } = new List<Address>();
        public ICollection<Order> orders { get; set; } = new List<Order>();

    }
}
