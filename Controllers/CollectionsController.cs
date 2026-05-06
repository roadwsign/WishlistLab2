using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WishlistLab2.Models;

namespace WishlistLab2.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CollectionsController : ControllerBase
    {
        private readonly WishlistContext _context;

        public CollectionsController(WishlistContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Collection>>> GetCollections()
        {
            return await _context.Collections
                .Include(c => c.CollectionItems)
                .ThenInclude(ci => ci.Item)
                .ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Collection>> GetCollection(int id)
        {
            var collection = await _context.Collections
                .Include(c => c.CollectionItems)
                .ThenInclude(ci => ci.Item)
                .FirstOrDefaultAsync(c => c.Id == id);

            if (collection == null) return NotFound();
            return collection;
        }

        [HttpPost]
        public async Task<ActionResult<Collection>> PostCollection(Collection collection)
        {
            _context.Collections.Add(collection);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetCollection), new { id = collection.Id }, collection);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutCollection(int id, Collection collection)
        {
            if (id != collection.Id) return BadRequest();
            _context.Entry(collection).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCollection(int id)
        {
            var collection = await _context.Collections.FindAsync(id);
            if (collection == null) return NotFound();
            _context.Collections.Remove(collection);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}