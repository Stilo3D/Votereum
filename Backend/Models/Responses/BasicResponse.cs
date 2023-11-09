namespace Votereum.Models.Responses
{
    public class BasicResponse
    {
        public string? Value { get; set; }
        public string? Message { get; set; }
        public string? ErrorMessage { get; set; }
        public int errorCode { get; set; } = 0;
    }
}
