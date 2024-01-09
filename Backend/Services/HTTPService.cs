using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Votereum.Models.Responses;
using Votereum.Services.Interfaces;

namespace Votereum.Services
{
    public class HTTPService : IHTTPService
    {
        public HTTPService() { }
        public ActionResult HttpOK(Object response)
        {
            return new OkObjectResult(response);
        }
        public ActionResult HttpResult(int HTTPCode)
        {
            switch (HTTPCode)
            {
                case 200:
                    return new OkResult();
                case 400:
                    return new BadRequestResult();
                case 401:
                    return new UnauthorizedResult();
                case 403:
                    return new ForbidResult();
                case 404:
                    return new NotFoundResult();
                default:
                    break;
            }
            return new NotFoundResult();
        }

        public ActionResult HttpResult(int HTTPCode, string message)
        {
            if(message == null)
            {
                message = "Coś poszło nie tak";
            }
            var response = new BasicResponse(message,HTTPCode);
            switch (HTTPCode)
            {
                case 200:
                    return new OkObjectResult(response);
                case 400:
                    return new BadRequestObjectResult(response);
                case 401:
                    return new UnauthorizedObjectResult(response);
                case 403:
                    return new ForbidResult(response.Message);
                case 404:
                    return new NotFoundObjectResult(response);
                default:
                    break;
            }
            return new NotFoundObjectResult(response);
        }
    }
}
