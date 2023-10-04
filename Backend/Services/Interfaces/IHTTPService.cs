using Microsoft.AspNetCore.Mvc;

namespace Votereum.Services.Interfaces
{
    public interface IHTTPService
    {
        ActionResult HttpOK(Object response);
        ActionResult HttpResult(int HTTPCode);
        ActionResult HttpResult(int HTTPCode, string message);
    }
}
