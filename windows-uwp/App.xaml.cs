using Windows.ApplicationModel.Activation;
using Windows.UI.Xaml;

namespace AwaitUwp
{
    sealed partial class App : Application
    {
        public App() { InitializeComponent(); }

        protected override void OnLaunched(LaunchActivatedEventArgs args)
        {
            if (Window.Current.Content == null)
                Window.Current.Content = new MainPage();
            Window.Current.Activate();
        }
    }
}
