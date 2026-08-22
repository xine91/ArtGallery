using Microsoft.AspNetCore.Mvc;
using ArtGallery.Services;
using Microsoft.AspNetCore.Localization;

namespace ArtGallery.Controllers
{
    public class InteriorController : Controller
    {
        private readonly ILocalizationService _localization;
        private readonly IPaintingService _paintingService;

        public InteriorController(ILocalizationService localization, IPaintingService paintingService)
        {
            _localization = localization;
            _paintingService = paintingService;
        }

        public IActionResult Index(int? paintingId)
        {
            var culture = GetCurrentCulture();
            ViewBag.Loc = _localization.GetAll(culture);
            ViewBag.Culture = culture;

            var paintings = _paintingService.GetAll().ToList();
            ViewBag.Paintings = paintings;

            if (paintingId.HasValue)
            {
                ViewBag.SelectedPainting = paintings.FirstOrDefault(p => p.Id == paintingId.Value);
            }
            else
            {
                ViewBag.SelectedPainting = paintings.FirstOrDefault();
            }

            return View();
        }

        private string GetCurrentCulture()
        {
            return HttpContext.Features.Get<IRequestCultureFeature>()?.RequestCulture.Culture.Name ?? "de";
        }
    }
}
