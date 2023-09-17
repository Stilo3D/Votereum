using Microsoft.AspNetCore.Mvc;

namespace Votereum.Services
{
    public interface IHTTPService
    {
        ActionResult HttpOK(Object response);
        ActionResult HttpResult(int HTTPCode);
        ActionResult HttpResult(int HTTPCode, string message);
    }
}
