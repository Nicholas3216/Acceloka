using Acceloka.Api;  // Your DbContext namespace
using Acceloka.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Acceloka.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]  // Creates /api/TestDb
    public class TestDbController : ControllerBase  // MUST be exact name
    {
        private readonly AccelokaDbContext _context;

        public TestDbController(AccelokaDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var count = await _context.Categories.CountAsync();
            return Ok(new { CategoryCount = count });
        }
    }
}
