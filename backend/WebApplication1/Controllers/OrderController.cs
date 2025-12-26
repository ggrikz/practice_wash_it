using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApplication1.Data;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderController : ControllerBase
    {
        private readonly ClDbContext _context;
        public OrderController(ClDbContext context) { _context = context; }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Order>>> GetOrders() =>
            await _context.orders.ToListAsync();

        [HttpGet("{id}")]
        public async Task<ActionResult<Order>> GetOrder(long id)
        {
            var order = await _context.orders.FindAsync(id);
            if (order == null) return NotFound();
            return order;
        }

        [HttpPost]
        public async Task<ActionResult<Order>> PostOrder(OrderCreateDto dto)
        {
            var order = new Order
            {
                id_user = dto.id_user,
                id_address = dto.id_address,
                id_status = dto.id_status,
                pickup_datetime = dto.pickup_datetime,
                delivery_datetime = dto.delivery_datetime
            };

            _context.orders.Add(order);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetOrder), new { id = order.id }, order);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutOrder(long id, OrderUpdateDto dto)
        {
            var order = await _context.orders.FindAsync(id);
            if (order == null) return NotFound();

            order.id_user = dto.id_user;
            order.id_address = dto.id_address;
            order.id_status = dto.id_status;
            order.pickup_datetime = dto.pickup_datetime;
            order.delivery_datetime = dto.delivery_datetime;

            _context.Entry(order).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteOrder(long id)
        {
            var order = await _context.orders.FindAsync(id);
            if (order == null) return NotFound();

            _context.orders.Remove(order);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }

    public class OrderCreateDto
    {
        public long id_user { get; set; }
        public long id_address { get; set; }
        public long id_status { get; set; }
        public DateTime pickup_datetime { get; set; }
        public DateTime delivery_datetime { get; set; }
    }

    public class OrderUpdateDto
    {
        public long id_user { get; set; }
        public long id_address { get; set; }
        public long id_status { get; set; }
        public DateTime pickup_datetime { get; set; }
        public DateTime delivery_datetime { get; set; }
    }
}