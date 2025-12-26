using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApplication1.Data;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderStatusController : ControllerBase
    {
        private readonly ClDbContext _context;

        public OrderStatusController(ClDbContext context)
        {
            _context = context;
        }

        // GET: api/OrderStatus
        [HttpGet]
        public async Task<ActionResult<IEnumerable<OrderStatus>>> GetOrderStatuses()
        {
            return await _context.order_statuses.ToListAsync();
        }

        // GET: api/OrderStatus/5
        [HttpGet("{id}")]
        public async Task<ActionResult<OrderStatus>> GetOrderStatus(long id)
        {
            var status = await _context.order_statuses.FindAsync(id);
            if (status == null) return NotFound();
            return status;
        }

        // POST: api/OrderStatus
        [HttpPost]
        public async Task<ActionResult<OrderStatus>> PostOrderStatus(OrderStatusCreateDto dto)
        {
            var status = new OrderStatus
            {
                name = dto.name
            };

            _context.order_statuses.Add(status);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetOrderStatus), new { id = status.id }, status);
        }

        // PUT: api/OrderStatus/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutOrderStatus(long id, OrderStatusUpdateDto dto)
        {
            var status = await _context.order_statuses.FindAsync(id);
            if (status == null) return NotFound();

            status.name = dto.name;

            _context.Entry(status).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/OrderStatus/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteOrderStatus(long id)
        {
            var status = await _context.order_statuses.FindAsync(id);
            if (status == null) return NotFound();

            _context.order_statuses.Remove(status);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }

    // DTO для создания новой записи
    public class OrderStatusCreateDto
    {
        public string name { get; set; } = null!;
    }

    // DTO для обновления записи
    public class OrderStatusUpdateDto
    {
        public string name { get; set; } = null!;
    }
}