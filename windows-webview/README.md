# Await Windows desktop package

This separate Windows desktop distribution hosts the production Await web export in Microsoft Edge WebView2. It bundles the web assets for offline startup and keeps records in a separate local WebView2 profile. It does not share the browser's records automatically. Export and restore a backup to move records.

The WebView2 Runtime must be installed on the target Windows device. The package uses the Partner Center identity supplied for Await. The MSIX is unsigned for Store submission and is validated with Windows SDK MakeAppx. Microsoft signs Store packages after certification. It is not a signed sideload installer.

Native PWA file/protocol associations, Share Target, widgets and note-taking OS registration are not included in this desktop wrapper. The in-app follow-up, backup and quick-note functions remain available. Windows installation and Store certification require independent verification.

The GitHub Actions workflow builds the web export and runs Build-Msix.ps1 on Windows. It uploads the MSIX as an Actions artifact without submitting it to Partner Center. Increase the package version for subsequent Store uploads. Local builds require Node 22, .NET 8 and the Windows SDK.
