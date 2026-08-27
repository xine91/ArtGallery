using Microsoft.AspNetCore.Mvc;
using ArtGallery.Services;
using Microsoft.AspNetCore.Localization;

namespace ArtGallery.Controllers
{
    public class InteriorController : Controller
    {
        private readonly ILocalizationService _localization;
        private readonly IPaintingService _paintingService;
        private readonly IWebHostEnvironment _env;
        private const long MaxFileSize = 10 * 1024 * 1024; // 10 MB
        private static readonly string[] AllowedExtensions = { ".jpg", ".jpeg", ".png", ".webp" };

        public InteriorController(ILocalizationService localization, IPaintingService paintingService, IWebHostEnvironment env)
        {
            _localization = localization;
            _paintingService = paintingService;
            _env = env;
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

            ViewBag.UploadedRoom = HttpContext.Session.GetString("UploadedRoom");
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> UploadRoom(IFormFile file)
        {
            if (file == null || file.Length == 0)
            {
                return Json(new { ok = false, error = "EmptyFile" });
            }
            if (file.Length > MaxFileSize)
            {
                return Json(new { ok = false, error = "FileTooLarge" });
            }
            var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
            if (string.IsNullOrEmpty(ext) || Array.IndexOf(AllowedExtensions, ext) < 0)
            {
                return Json(new { ok = false, error = "InvalidFormat" });
            }

            var uploadsDir = Path.Combine(_env.WebRootPath, "uploads", "interiors");
            Directory.CreateDirectory(uploadsDir);

            var fileName = $"{Guid.NewGuid():N}{ext}";
            var filePath = Path.Combine(uploadsDir, fileName);

            await using (var stream = System.IO.File.Create(filePath))
            {
                await file.CopyToAsync(stream);
            }

            var url = $"/uploads/interiors/{fileName}";
            HttpContext.Session.SetString("UploadedRoom", url);
            return Json(new { ok = true, url });
        }

        private string GetCurrentCulture()
        {
            return HttpContext.Features.Get<IRequestCultureFeature>()?.RequestCulture.Culture.Name ?? "de";
        }
    }
}

