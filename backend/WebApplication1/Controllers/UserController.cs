using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApplication1.Data;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly ClDbContext _context;

        public UserController(ClDbContext context)
        {
            _context = context;
        }

        // GET: api/user
        [HttpGet]
        public async Task<ActionResult<IEnumerable<User>>> GetUsers()
        {
            return await _context.users.ToListAsync();
        }

        // GET: api/user/5
        [HttpGet("{id}")]
        public async Task<ActionResult<User>> GetUser(long id)
        {
            var user = await _context.users.FindAsync(id);
            if (user == null) return NotFound();
            return user;
        }

        // POST: api/user
        [HttpPost]
        public async Task<ActionResult<User>> PostUser(UserCreateDto dto)
        {
            var user = new User
            {
                full_name = dto.full_name,
                email = dto.email,
                phone = dto.phone,
                password = dto.password
            };

            _context.users.Add(user);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetUser), new { id = user.id }, user);
        }

        // PUT: api/user/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutUser(long id, UserUpdateDto dto)
        {
            var user = await _context.users.FindAsync(id);
            if (user == null) return NotFound();

            user.full_name = dto.full_name;
            user.email = dto.email;
            user.phone = dto.phone;
            user.password = dto.password;

            _context.Entry(user).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/user/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUser(long id)
        {
            var user = await _context.users.FindAsync(id);
            if (user == null) return NotFound();

            _context.users.Remove(user);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }

    // DTO для создания нового пользователя
    public class UserCreateDto
    {
        public string full_name { get; set; } = null!;
        public string email { get; set; } = null!;
        public string phone { get; set; } = null!;
        public string password { get; set; } = null!;
    }

    // DTO для обновления пользователя
    public class UserUpdateDto
    {
        public string full_name { get; set; } = null!;
        public string email { get; set; } = null!;
        public string phone { get; set; } = null!;
        public string password { get; set; } = null!;
    }
}