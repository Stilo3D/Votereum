using Votereum.Models.Responses;
using Votereum.Services.Interfaces;

namespace Votereum.Services
{
    public class ErrorService : IErrorService
    {
        public T SetErrorResponse<T>(string message, int errorcode) where T : BasicResponse, new() => new T
        {
            Message = message,
            errorCode = errorcode
        };
    }
}
