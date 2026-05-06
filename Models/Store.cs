using System.Text.Json.Serialization;

namespace WishlistLab2.Models
{
    public class Store
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string? WebsiteUrl { get; set; }
        
        [JsonIgnore]
        public virtual ICollection<Item> Items { get; set; } = new List<Item>();
    }
}