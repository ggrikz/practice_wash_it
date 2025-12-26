using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApplication1.Data;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderItemController : ControllerBase
    {
        private readonly ClDbContext _context;
        public OrderItemController(ClDbContext context) { _context = context; }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<OrderItem>>> GetOrderItems() =>
            await _context.order_items.ToListAsync();

        [HttpGet("{id}")]
        public async Task<ActionResult<OrderItem>> GetOrderItem(long id)
        {
            var item = await _context.order_items.FindAsync(id);
            if (item == null) return NotFound();
            return item;
        }

        [HttpPost]
        public async Task<ActionResult<OrderItem>> PostOrderItem(OrderItemCreateDto dto)
        {
            var item = new OrderItem
            {
                id_order = dto.id_order,
                id_item = dto.id_item,
                quantity = dto.quantity
            };
            _context.order_items.Add(item);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetOrderItem), new { id = item.id }, item);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutOrderItem(long id, OrderItemUpdateDto dto)
        {
            var item = await _context.order_items.FindAsync(id);
            if (item == null) return NotFound();

            item.id_order = dto.id_order;
            item.id_item = dto.id_item;
            item.quantity = dto.quantity;

            _context.Entry(item).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteOrderItem(long id)
        {
            var item = await _context.order_items.FindAsync(id);
            if (item == null) return NotFound();

            _context.order_items.Remove(item);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }

    public class OrderItemCreateDto
    {
        public long id_order { get; set; }
        public long id_item { get; set; }
        public int quantity { get; set; }
    }

    public class OrderItemUpdateDto
    {
        public long id_order { get; set; }
        public long id_item { get; set; }
        public int quantity { get; set; }
    }
}