namespace WishlistLab2.Models
{
    public class CollectionItem
    {
        public int CollectionId { get; set; }
        public virtual Collection? Collection { get; set; }

        public int ItemId { get; set; }
        public virtual Item? Item { get; set; }
    }
}