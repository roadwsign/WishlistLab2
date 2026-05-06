using System.ComponentModel.DataAnnotations;

namespace WishlistLab2.Models
{
    public class Category
    {
        public int Id { get; set; }
        
        [Required(ErrorMessage = "Поле не повинно бути порожнім")]
        [Display(Name = "Категорія")]
        public string Name { get; set; }
        
        public virtual ICollection<Item> Items { get; set; } = new List<Item>();
    }
}