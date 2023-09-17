using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Identity;

namespace Votereum.Models
{
    public class Role
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string RoleName { get; set; } 
        
        [Required]
        public string PolishName { get; set; }

        public ICollection<User> Users { get; set; }

        public Role(string RoleName,string PolishName)
        {
            this.RoleName = RoleName;
            this.PolishName = PolishName;
        }
    }
}
