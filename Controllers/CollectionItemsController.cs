using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WishlistLab2.Models;

namespace WishlistLab2.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CollectionItemsController : ControllerBase
    {
        private readonly WishlistContext _context;

        public CollectionItemsController(WishlistContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<ActionResult<CollectionItem>> PostCollectionItem(CollectionItem collectionItem)
        {
            _context.CollectionItems.Add(collectionItem);
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateException)
            {
                if (CollectionItemExists(collectionItem.CollectionId, collectionItem.ItemId))
                {
                    return Conflict();
                }
                else
                {
                    throw;
                }
            }

            return Ok(collectionItem);
        }

        [HttpDelete("{collectionId}/{itemId}")]
        public async Task<IActionResult> DeleteCollectionItem(int collectionId, int itemId)
        {
            var collectionItem = await _context.CollectionItems.FindAsync(collectionId, itemId);
            if (collectionItem == null)
            {
                return NotFound();
            }

            _context.CollectionItems.Remove(collectionItem);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool CollectionItemExists(int collectionId, int itemId)
        {
            return _context.CollectionItems.Any(e => e.CollectionId == collectionId && e.ItemId == itemId);
        }
    }
}
