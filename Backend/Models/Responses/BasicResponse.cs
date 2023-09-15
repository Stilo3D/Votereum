namespace Votereum.Models.Responses
{
    public class BasicResponse
    {
        public string? Value { get; set; }
        public string? Message { get; set; }
        public int Error { get; set; } = 0;
    }
}
