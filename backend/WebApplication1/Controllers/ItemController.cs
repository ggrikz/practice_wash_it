using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApplication1.Data;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ItemController : ControllerBase
    {
        private readonly ClDbContext _context;
        public ItemController(ClDbContext context) { _context = context; }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Item>>> GetItems() =>
            await _context.items.ToListAsync();

        [HttpGet("{id}")]
        public async Task<ActionResult<Item>> GetItem(long id)
        {
            var item = await _context.items.FindAsync(id);
            if (item == null) return NotFound();
            return item;
        }

        [HttpPost]
        public async Task<ActionResult<Item>> PostItem(ItemCreateDto dto)
        {
            var item = new Item
            {
                id_category = dto.id_category,
                id_service_type = dto.id_service_type,
                name = dto.name,
                price = dto.price
            };
            _context.items.Add(item);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetItem), new { id = item.id }, item);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutItem(long id, ItemUpdateDto dto)
        {
            var item = await _context.items.FindAsync(id);
            if (item == null) return NotFound();

            item.id_category = dto.id_category;
            item.id_service_type = dto.id_service_type;
            item.name = dto.name;
            item.price = dto.price;

            _context.Entry(item).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteItem(long id)
        {
            var item = await _context.items.FindAsync(id);
            if (item == null) return NotFound();

            _context.items.Remove(item);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }

    public class ItemCreateDto
    {
        public long id_category { get; set; }
        public long id_service_type { get; set; }
        public string name { get; set; } = null!;
        public decimal price { get; set; }
    }

    public class ItemUpdateDto
    {
        public long id_category { get; set; }
        public long id_service_type { get; set; }
        public string name { get; set; } = null!;
        public decimal price { get; set; }
    }
}