using System.Text.Json.Serialization;

namespace WishlistLab2.Models
{
    public class Priority
    {
        public int Id { get; set; }
        public string Name { get; set; }
        
        [JsonIgnore]
        public virtual ICollection<Item> Items { get; set; } = new List<Item>();
    }
}