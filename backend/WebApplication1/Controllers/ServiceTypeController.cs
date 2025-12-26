using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApplication1.Data;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ServiceTypeController : ControllerBase
    {
        private readonly ClDbContext _context;
        public ServiceTypeController(ClDbContext context) { _context = context; }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ServiceType>>> GetServiceTypes() =>
            await _context.service_types.ToListAsync();

        [HttpGet("{id}")]
        public async Task<ActionResult<ServiceType>> GetServiceType(long id)
        {
            var serviceType = await _context.service_types.FindAsync(id);
            if (serviceType == null) return NotFound();
            return serviceType;
        }

        [HttpPost]
        public async Task<ActionResult<ServiceType>> PostServiceType(ServiceTypeCreateDto dto)
        {
            var serviceType = new ServiceType
            {
                name = dto.name,
                description = dto.description
            };
            _context.service_types.Add(serviceType);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetServiceType), new { id = serviceType.id }, serviceType);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutServiceType(long id, ServiceTypeUpdateDto dto)
        {
            var serviceType = await _context.service_types.FindAsync(id);
            if (serviceType == null) return NotFound();

            serviceType.name = dto.name;
            serviceType.description = dto.description;

            _context.Entry(serviceType).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteServiceType(long id)
        {
            var serviceType = await _context.service_types.FindAsync(id);
            if (serviceType == null) return NotFound();

            _context.service_types.Remove(serviceType);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }

    public class ServiceTypeCreateDto
    {
        public string name { get; set; } = null!;
        public string description { get; set; } = null!;
    }

    public class ServiceTypeUpdateDto
    {
        public string name { get; set; } = null!;
        public string description { get; set; } = null!;
    }
}