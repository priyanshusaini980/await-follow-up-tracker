using System.Diagnostics;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace Await;

internal static class Program
{
    [STAThread]
    private static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new AwaitWindow());
    }
}

internal sealed class AwaitWindow : Form
{
    private const string Host = "await.example";
    private const string Scope = "/await-follow-up-tracker/";
    private readonly WebView2 browser = new() { Dock = DockStyle.Fill };

    public AwaitWindow()
    {
        Text = "Await by Aevon Digital";
        MinimumSize = new Size(360, 520);
        Size = new Size(1200, 850);
        BackColor = Color.FromArgb(243, 237, 223);
        Controls.Add(browser);
        Shown += async (_, _) => await InitializeBrowser();
    }

    private async Task InitializeBrowser()
    {
        try
        {
            // A separate, persistent profile keeps records on this device.
            var profile = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "Aevon Digital", "Await", "WebView2");
            Directory.CreateDirectory(profile);
            var environment = await CoreWebView2Environment.CreateAsync(null, profile);
            await browser.EnsureCoreWebView2Async(environment);
            var core = browser.CoreWebView2;
            core.SetVirtualHostNameToFolderMapping(Host,
                Path.Combine(AppContext.BaseDirectory, "web"), CoreWebView2HostResourceAccessKind.Deny);
            core.Settings.AreDevToolsEnabled = false;
            core.Settings.IsStatusBarEnabled = false;
            core.NavigationStarting += (_, e) =>
            {
                if (IsAwaitUri(e.Uri)) return;
                e.Cancel = true;
                if (e.IsUserInitiated) OpenExternal(e.Uri);
            };
            core.NewWindowRequested += (_, e) =>
            {
                e.Handled = true;
                if (e.IsUserInitiated) OpenExternal(e.Uri);
            };
            core.Navigate("https://" + Host + Scope);
        }
        catch (Exception error)
        {
            MessageBox.Show(this,
                "Await could not start its local web view. Check that Microsoft Edge WebView2 Runtime is installed.\n\n" + error.Message,
                "Await startup", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }

    private static bool IsAwaitUri(string value) =>
        Uri.TryCreate(value, UriKind.Absolute, out var uri) &&
        uri.Scheme == Uri.UriSchemeHttps && uri.Host.Equals(Host, StringComparison.OrdinalIgnoreCase) &&
        uri.IsDefaultPort && uri.AbsolutePath.StartsWith(Scope, StringComparison.Ordinal);

    private static void OpenExternal(string value)
    {
        if (!Uri.TryCreate(value, UriKind.Absolute, out var uri) ||
            uri.Scheme != Uri.UriSchemeHttps || !string.IsNullOrEmpty(uri.UserInfo)) return;
        try { Process.Start(new ProcessStartInfo(uri.AbsoluteUri) { UseShellExecute = true }); }
        catch (Exception) { /* The system may have no registered browser. */ }
    }
}
