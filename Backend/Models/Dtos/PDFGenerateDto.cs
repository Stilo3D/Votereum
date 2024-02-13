namespace Votereum.Models.Dtos
{
    public class PDFGenerateDto
    {
        public string VotingNumber { get; set; }
        public string Name { get; set; }
        public string SessionName { get; set; }
        public string SessionDate { get; set; }
        public string OptionsHeader { get; set; }
        public string ResultHeader { get; set; }
        public bool IsPublic { get; set; }
        public string Resolution {  get; set; }
        public string? NamedColumn1 { get; set; }
        public string? NamedColumn2 { get; set; }
        public string? Position { get; set; }
        public string? Signature { get; set; }
        public List<(string,string)>? Votes { get; set; } = new List<(string,string)>();
    }
}
