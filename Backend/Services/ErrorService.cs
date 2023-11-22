using Votereum.Models.Responses;
using Votereum.Services.Interfaces;

namespace Votereum.Services
{
    public class ErrorService : IErrorService
    {
        public T GetErrorResponse<T>(string message, int errorcode) where T : BasicResponse, new()
        {
            return new T
            {
                Message = message,
                ErrorCode = errorcode
            };
        }
    }
}
