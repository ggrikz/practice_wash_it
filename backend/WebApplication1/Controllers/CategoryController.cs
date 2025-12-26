using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApplication1.Data;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoryController : ControllerBase
    {
        private readonly ClDbContext _context;
        public CategoryController(ClDbContext context) { _context = context; }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Category>>> GetCategories() =>
            await _context.categories.ToListAsync();

        [HttpGet("{id}")]
        public async Task<ActionResult<Category>> GetCategory(long id)
        {
            var category = await _context.categories.FindAsync(id);
            if (category == null) return NotFound();
            return category;
        }

        [HttpPost]
        public async Task<ActionResult<Category>> PostCategory(CategoryCreateDto dto)
        {
            var category = new Category
            {
                name = dto.name,
                description = dto.description
            };
            _context.categories.Add(category);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetCategory), new { id = category.id }, category);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutCategory(long id, CategoryUpdateDto dto)
        {
            var category = await _context.categories.FindAsync(id);
            if (category == null) return NotFound();

            category.name = dto.name;
            category.description = dto.description;

            _context.Entry(category).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCategory(long id)
        {
            var category = await _context.categories.FindAsync(id);
            if (category == null) return NotFound();

            _context.categories.Remove(category);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }

    public class CategoryCreateDto
    {
        public string name { get; set; } = null!;
        public string description { get; set; } = null!;
    }

    public class CategoryUpdateDto
    {
        public string name { get; set; } = null!;
        public string description { get; set; } = null!;
    }
}