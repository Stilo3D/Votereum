namespace Votereum.Models.Responses
{
    public class BasicResponse
    {
        public string? Value { get; set; } = "";
        public string? Message { get; set; } = "";
        public int ErrorCode { get; set; } = 0;

        public BasicResponse() { }
        public BasicResponse(string message, int errorCode)
        {
            Message = message;
            ErrorCode = errorCode;
        }
    }
}
