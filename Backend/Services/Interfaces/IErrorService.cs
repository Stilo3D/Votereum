using Votereum.Models.Responses;

namespace Votereum.Services.Interfaces
{
    public interface IErrorService
    {
        T SetErrorResponse<T>(string message, int errorcode) where T : BasicResponse, new();
    }
}
