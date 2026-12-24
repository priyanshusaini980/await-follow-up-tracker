using System;
using System.IO;
using Microsoft.UI.Xaml.Controls;
using Microsoft.Web.WebView2.Core;
using Windows.ApplicationModel;
using Windows.System;
using Windows.UI.Xaml;
using Windows.UI.Xaml.Controls;

namespace AwaitUwp
{
    public sealed partial class MainPage : Page
    {
        private const string Host = "await.example";
        private const string Scope = "/await-follow-up-tracker/";
        private bool initialized;

        public MainPage() { InitializeComponent(); }

        private async void Browser_Loaded(object sender, RoutedEventArgs args)
        {
            if (initialized) return;
            initialized = true;
            try
            {
                await Browser.EnsureCoreWebView2Async();
                var core = Browser.CoreWebView2;
                core.SetVirtualHostNameToFolderMapping(Host,
                    Path.Combine(Package.Current.InstalledLocation.Path, "web"),
                    CoreWebView2HostResourceAccessKind.Deny);
                core.NavigationStarting += async (s, e) =>
                {
                    if (IsLocal(e.Uri)) return;
                    e.Cancel = true;
                    if (e.IsUserInitiated) await OpenExternal(e.Uri);
                };
                core.NewWindowRequested += async (s, e) =>
                {
                    e.Handled = true;
                    if (e.IsUserInitiated) await OpenExternal(e.Uri);
                };
                core.Navigate("https://" + Host + Scope);
            }
            catch (Exception error)
            {
                ErrorText.Text = "Await could not start. Check that Microsoft Edge WebView2 Runtime is installed.\n" + error.Message;
                ErrorText.Visibility = Visibility.Visible;
            }
        }

        private static bool IsLocal(string value)
        {
            return Uri.TryCreate(value, UriKind.Absolute, out var uri) &&
                uri.Scheme == "https" && uri.Host.Equals(Host, StringComparison.OrdinalIgnoreCase) &&
                uri.IsDefaultPort && uri.AbsolutePath.StartsWith(Scope, StringComparison.Ordinal);
        }

        private static async System.Threading.Tasks.Task OpenExternal(string value)
        {
            if (Uri.TryCreate(value, UriKind.Absolute, out var uri) &&
                uri.Scheme == "https" && string.IsNullOrEmpty(uri.UserInfo))
            {
                try { await Launcher.LaunchUriAsync(uri); } catch (Exception) { }
            }
        }
    }
}
