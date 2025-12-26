using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApplication1.Data;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AddressController : ControllerBase
    {
        private readonly ClDbContext _context;
        public AddressController(ClDbContext context) { _context = context; }

        // GET: api/address
        [HttpGet]
        public async Task<ActionResult<IEnumerable<AddressDto>>> GetAddresses()
        {
            var addresses = await _context.addresses
                .Include(a => a.users) // подгружаем пользователя
                .ToListAsync();

            return addresses.Select(a => new AddressDto
            {
                id = a.id,
                id_user = a.id_user,
                street = a.street,
                house = a.house,
                apartment = a.apartment,
                comment = a.comment,
                user = new UserDto
                {
                    id = a.users.id,
                    full_name = a.users.full_name,
                    email = a.users.email,
                    phone = a.users.phone
                }
            }).ToList();
        }

        // GET: api/address/5
        [HttpGet("{id}")]
        public async Task<ActionResult<AddressDto>> GetAddress(long id)
        {
            var address = await _context.addresses
                .Include(a => a.users)
                .FirstOrDefaultAsync(a => a.id == id);

            if (address == null) return NotFound();

            return new AddressDto
            {
                id = address.id,
                id_user = address.id_user,
                street = address.street,
                house = address.house,
                apartment = address.apartment,
                comment = address.comment,
                user = new UserDto
                {
                    id = address.users.id,
                    full_name = address.users.full_name,
                    email = address.users.email,
                    phone = address.users.phone
                }
            };
        }

        // POST: api/address
        [HttpPost]
        public async Task<ActionResult<Address>> PostAddress(AddressCreateDto dto)
        {
            var address = new Address
            {
                id_user = dto.id_user,
                street = dto.street,
                house = dto.house,
                apartment = dto.apartment,
                comment = dto.comment
            };

            _context.addresses.Add(address);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetAddress), new { id = address.id }, address);
        }

        // PUT: api/address/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutAddress(long id, AddressUpdateDto dto)
        {
            var address = await _context.addresses.FindAsync(id);
            if (address == null) return NotFound();

            address.id_user = dto.id_user;
            address.street = dto.street;
            address.house = dto.house;
            address.apartment = dto.apartment;
            address.comment = dto.comment;

            _context.Entry(address).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        // DELETE: api/address/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAddress(long id)
        {
            var address = await _context.addresses.FindAsync(id);
            if (address == null) return NotFound();

            _context.addresses.Remove(address);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }

    // DTO для создания
    public class AddressCreateDto
    {
        public long id_user { get; set; }
        public string street { get; set; } = null!;
        public string house { get; set; } = null!;
        public string apartment { get; set; } = null!;
        public string comment { get; set; } = null!;
    }

    // DTO для обновления
    public class AddressUpdateDto
    {
        public long id_user { get; set; }
        public string street { get; set; } = null!;
        public string house { get; set; } = null!;
        public string apartment { get; set; } = null!;
        public string comment { get; set; } = null!;
    }

    // DTO для вывода адреса с пользователем
    public class AddressDto
    {
        public long id { get; set; }
        public long id_user { get; set; }
        public string street { get; set; } = null!;
        public string house { get; set; } = null!;
        public string apartment { get; set; } = null!;
        public string comment { get; set; } = null!;
        public UserDto? user { get; set; }
    }

    // DTO для пользователя без циклов
    public class UserDto
    {
        public long id { get; set; }
        public string full_name { get; set; } = null!;
        public string email { get; set; } = null!;
        public string phone { get; set; } = null!;
    }
}
