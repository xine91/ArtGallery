namespace ArtGallery.Services
{
    public interface IEmailService
    {
        Task SendEmailAsync(string subject, string message);
    }
}
