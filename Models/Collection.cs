namespace WishlistLab2.Models
{
    public class Collection
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public DateTime? EventDate { get; set; }
        
        public virtual ICollection<CollectionItem> CollectionItems { get; set; } = new List<CollectionItem>();
    }
}