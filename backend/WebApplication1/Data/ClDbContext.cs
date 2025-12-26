using Microsoft.EntityFrameworkCore;
using WebApplication1.Models;

namespace WebApplication1.Data
{
    public class ClDbContext : DbContext
    {
        public ClDbContext(DbContextOptions<ClDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> users { get; set; } = null!;
        public DbSet<Address> addresses { get; set; } = null!;
        public DbSet<ServiceType> service_types { get; set; } = null!;
        public DbSet<Category> categories { get; set; } = null!;
        public DbSet<Item> items { get; set; } = null!;
        public DbSet<Order> orders { get; set; } = null!;
        public DbSet<OrderItem> order_items { get; set; } = null!;
        public DbSet<OrderStatus> order_statuses { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<User>().ToTable("users");
            modelBuilder.Entity<Address>().ToTable("addresses");
            modelBuilder.Entity<ServiceType>().ToTable("service_types");
            modelBuilder.Entity<Category>().ToTable("categories");
            modelBuilder.Entity<Item>().ToTable("items");
            modelBuilder.Entity<Order>().ToTable("orders");
            modelBuilder.Entity<OrderItem>().ToTable("order_items");
            modelBuilder.Entity<OrderStatus>().ToTable("order_statuses");

            // Навигация
            modelBuilder.Entity<Address>()
                .HasOne(a => a.users)
                .WithMany(u => u.addresses)
                .HasForeignKey(a => a.id_user);

            modelBuilder.Entity<Item>()
                .HasOne(i => i.categories)
                .WithMany(c => c.items)
                .HasForeignKey(i => i.id_category);

            modelBuilder.Entity<Item>()
                .HasOne(i => i.service_types)
                .WithMany(s => s.items)
                .HasForeignKey(i => i.id_service_type);

            modelBuilder.Entity<Order>()
                .HasOne(o => o.user)
                .WithMany(u => u.orders)
                .HasForeignKey(o => o.id_user);

            modelBuilder.Entity<Order>()
                .HasOne(o => o.address)
                .WithMany(a => a.orders)
                .HasForeignKey(o => o.id_address);

            modelBuilder.Entity<Order>()
                .HasOne(o => o.status)
                .WithMany(s => s.orders)
                .HasForeignKey(o => o.id_status);

            modelBuilder.Entity<OrderItem>()
                .HasOne(oi => oi.orders)
                .WithMany(o => o.order_items)
                .HasForeignKey(oi => oi.id_order);

            modelBuilder.Entity<OrderItem>()
                .HasOne(oi => oi.items)
                .WithMany(i => i.order_items)
                .HasForeignKey(oi => oi.id_item);
        }
    }
}