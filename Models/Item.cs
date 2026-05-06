namespace WishlistLab2.Models
{
    public class Item
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public decimal Price { get; set; }
        public bool IsPurchased { get; set; }
        public DateTime? PurchaseDate { get; set; }
        public string? ImageUrl { get; set; }
        
        public int CategoryId { get; set; }
        public virtual Category? Category { get; set; }

        public int? StoreId { get; set; }
        public virtual Store? Store { get; set; }

        public int PriorityId { get; set; }
        public virtual Priority? Priority { get; set; }

        public virtual ICollection<CollectionItem> CollectionItems { get; set; } = new List<CollectionItem>();
    }
}