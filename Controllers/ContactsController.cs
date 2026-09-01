using Microsoft.AspNetCore.Mvc;
using ArtGallery.Services;
using ArtGallery.Models;
using Microsoft.AspNetCore.Localization;

namespace ArtGallery.Controllers
{
    public class ContactsController : Controller
    {
        private readonly ILocalizationService _localization;
        private readonly IEmailService _emailService;

        public ContactsController(ILocalizationService localization, IEmailService emailService)
        {
            _localization = localization;
            _emailService = emailService;
        }

        public IActionResult Index()
        {
            var culture = GetCurrentCulture();
            ViewBag.Loc = _localization.GetAll(culture);
            ViewBag.Culture = culture;
            return View(new ContactViewModel());
        }

        [HttpPost]
        public async Task<IActionResult> Index(ContactViewModel model)
        {
            var culture = GetCurrentCulture();
            ViewBag.Loc = _localization.GetAll(culture);
            ViewBag.Culture = culture;

            if (ModelState.IsValid)
            {
                string messageBody = $"Name: {model.Name}\nEmail: {model.Email}\n\nMessage:\n{model.Message}";

                try 
                {
                    await _emailService.SendEmailAsync($"Contact Form: {model.Subject}", messageBody);
                    TempData["Success"] = _localization.Get("MessageSent", culture);
                }
                catch (Exception)
                {
                    ModelState.AddModelError("", _localization.Get("EmailError", culture));
                }

                if (TempData["Success"] != null)
                {
                    return RedirectToAction("Index");
                }
            }

            return View(model);
        }

        private string GetCurrentCulture()
        {
            return HttpContext.Features.Get<IRequestCultureFeature>()?.RequestCulture.Culture.Name ?? "ru";
        }
    }
}
