namespace WishlistLab2.Models
{
    public class Store
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string? WebsiteUrl { get; set; }
        
        public virtual ICollection<Item> Items { get; set; } = new List<Item>();
    }
}