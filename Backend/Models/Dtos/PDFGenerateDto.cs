namespace Votereum.Models.Dtos
{
    public class PDFGenerateDto
    {
        public string Name { get; set; }
        public string OptionsHeader { get; set; }
        public string ResultHeader { get; set; }
        public string Position { get; set; }
        public string Signature { get; set; }
        public bool IsPublic { get; set; }
        public List<(string,string)>? Votes { get; set; } = new List<(string,string)>();
    }
}
