using Microsoft.EntityFrameworkCore;

namespace WishlistLab2.Models
{
    public class WishlistContext : DbContext
    {
        public virtual DbSet<Category> Categories { get; set; }
        public virtual DbSet<Item> Items { get; set; }
        public virtual DbSet<Collection> Collections { get; set; }
        public virtual DbSet<CollectionItem> CollectionItems { get; set; }
        public virtual DbSet<Store> Stores { get; set; }
        public virtual DbSet<Priority> Priorities { get; set; }

        public WishlistContext(DbContextOptions<WishlistContext> options) : base(options) { }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<CollectionItem>()
                .HasKey(ci => new { ci.CollectionId, ci.ItemId });
        }
    }
}