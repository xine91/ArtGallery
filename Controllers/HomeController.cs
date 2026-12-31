using Microsoft.AspNetCore.Mvc;
using ArtGallery.Services;
using Microsoft.AspNetCore.Localization;

namespace ArtGallery.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILocalizationService _localization;
        private readonly IPaintingService _paintingService;

        public HomeController(ILocalizationService localization, IPaintingService paintingService)
        {
            _localization = localization;
            _paintingService = paintingService;
        }

        public IActionResult Index()
        {
            var culture = GetCurrentCulture();
            ViewBag.Loc = _localization.GetAll(culture);
            ViewBag.Culture = culture;
            ViewBag.FeaturedPaintings = _paintingService.GetFeatured();
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult SetLanguage(string culture, string returnUrl)
        {
            if (culture is not ("de" or "en" or "uk"))
            {
                culture = "de";
            }

            Response.Cookies.Append(
                CookieRequestCultureProvider.DefaultCookieName,
                CookieRequestCultureProvider.MakeCookieValue(new RequestCulture(culture)),
                new CookieOptions { Expires = DateTimeOffset.UtcNow.AddYears(1) }
            );

            return LocalRedirect(Url.IsLocalUrl(returnUrl) ? returnUrl : "/");
        }

        public IActionResult Error()
        {
            var culture = GetCurrentCulture();
            ViewBag.Loc = _localization.GetAll(culture);
            ViewBag.Culture = culture;
            ViewBag.Title = _localization.Get("ErrorTitle", culture);
            return View();
        }

        private string GetCurrentCulture()
        {
            return HttpContext.Features.Get<IRequestCultureFeature>()?.RequestCulture.Culture.Name ?? "ru";
        }
    }
}
