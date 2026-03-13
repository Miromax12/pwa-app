import { useState, useEffect } from 'react';

export default function Home() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`User response to the install prompt: ${outcome}`);
    setDeferredPrompt(null);
    setShowInstallPrompt(false);
  };

  return (
    <div className="page">
      {showInstallPrompt && (
        <div className="install-prompt">
          <div>
            <strong>Install this app!</strong> Add it to your home screen for quick access.
          </div>
          <button onClick={handleInstall}>Install Now</button>
        </div>
      )}

      <div className="card">
        <h1>Welcome to our PWA 🎉</h1>
        <p>This is a Progressive Web App - a website that works like a native app on your device.</p>
      </div>

      <div className="card">
        <h2>What's a PWA?</h2>
        <p>
          A Progressive Web App is a website enhanced with modern web capabilities that allows users to:
        </p>
        <ul style={{ marginLeft: '1.5rem', marginTop: '1rem', lineHeight: '1.8' }}>
          <li><strong>Install on home screen:</strong> Add this app to your phone's home screen like a native app</li>
          <li><strong>Work offline:</strong> Access cached content when you're offline (thanks to service workers)</li>
          <li><strong>Push notifications:</strong> Receive notifications even when the app is closed</li>
          <li><strong>Full screen:</strong> Hides browser controls for an immersive experience</li>
          <li><strong>No app store needed:</strong> Just a link to share with anyone</li>
        </ul>
      </div>

      <div className="card">
        <h2>🚀 Try It Out</h2>
        <p><strong>On iOS (Safari):</strong></p>
        <ol style={{ marginLeft: '1.5rem', marginTop: '0.5rem', lineHeight: '1.8' }}>
          <li>Open this app in Safari</li>
          <li>Tap the Share button (↗️)</li>
          <li>Scroll down and tap "Add to Home Screen"</li>
          <li>Confirm and tap "Add"</li>
        </ol>

        <p style={{ marginTop: '1rem' }}><strong>On Android (Chrome):</strong></p>
        <ol style={{ marginLeft: '1.5rem', marginTop: '0.5rem', lineHeight: '1.8' }}>
          <li>Open this app in Chrome</li>
          <li>Tap the menu icon (⋮) at the top right</li>
          <li>Tap "Install app"</li>
          <li>Confirm the installation</li>
        </ol>
      </div>

      <div className="card">
        <h2>📍 This App Includes:</h2>
        <ul style={{ marginLeft: '1.5rem', marginTop: '1rem', lineHeight: '1.8' }}>
          <li>✅ Service Worker for offline support</li>
          <li>✅ Web App Manifest with app metadata</li>
          <li>✅ Responsive design for all devices</li>
          <li>✅ Multiple pages with routing</li>
          <li>✅ PWA install prompt (on supported browsers)</li>
        </ul>
      </div>
    </div>
  );
}
