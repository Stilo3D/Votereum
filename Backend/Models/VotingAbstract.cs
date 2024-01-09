using Org.BouncyCastle.Asn1.X509;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Diagnostics.CodeAnalysis;

namespace Votereum.Models
{
    public abstract class VotingAbstract
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.None)]
        [Column(Order = 0)]
        public int Id { get; set; }
        [Required]
        [StringLength(500)]
        [Column(Order = 1)]
        public string Name { get; set; }
        [Required]
        [StringLength(1000)]
        [Column(Order = 2)]
        public string Description { get; set; }
        [Required]
        [Column(Order = 3)]
        public int TypeId { get; set; }
        [Required]
        [Column(Order = 4)]
        public int StatusId { get; set; }
        [Column(Order = 5)]
        public DateTime? StartDate { get; set; }
        [Column(Order = 6)]
        public DateTime? EndDate { get; set; }
        public VotingTypes? Type { get; set; }

        //public int CheckStatus()    //dopóki nie ma serwisu automatycznego sprawdzania, mamy tą funkcję
        //{
        //    if (StartDate > DateTime.Now)//status nierozpoczęte
        //    {
        //        return 0;
        //    }
        //    else if (EndDate < DateTime.Now)//status zakonczone
        //    {
        //        return 2;
        //    }
        //    else return 1; //active??
        //}

    }
}
