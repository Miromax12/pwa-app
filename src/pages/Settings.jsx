import { useState, useEffect } from 'react';

export default function Settings() {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    autoRefresh: true,
  });
  const [swStatus, setSwStatus] = useState('');

  useEffect(() => {
    // Check service worker status
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(() => {
        setSwStatus('✅ Service Worker Active');
      }).catch(() => {
        setSwStatus('⚠️ Service Worker Not Available');
      });
    }

    // Load saved settings
    const saved = localStorage.getItem('appSettings');
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  const handleChange = (key) => {
    const newSettings = {
      ...settings,
      [key]: !settings[key]
    };
    setSettings(newSettings);
    localStorage.setItem('appSettings', JSON.stringify(newSettings));
  };

  const clearCache = async () => {
    if ('caches' in window) {
      try {
        const cacheNames = await caches.keys();
        await Promise.all(
          cacheNames.map(name => caches.delete(name))
        );
        alert('✅ Cache cleared successfully!');
      } catch (error) {
        alert('❌ Error clearing cache: ' + error.message);
      }
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Settings</h1>
        <p>Customize your PWA experience</p>
      </div>

      <div className="card">
        <h2>📊 App Status</h2>
        <p style={{ fontSize: '1.1rem', margin: '1rem 0' }}>
          <strong>Service Worker Status:</strong> {swStatus}
        </p>
        <p style={{ fontSize: '0.9rem', color: '#666' }}>
          The service worker enables offline functionality and caching
        </p>
      </div>

      <div className="settings-form">
        <h2>⚙️ Preferences</h2>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={() => handleChange('notifications')}
              style={{ marginRight: '0.5rem', width: 'auto' }}
            />
            Enable Notifications
          </label>
          <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '0.5rem' }}>
            Receive push notifications from the app
          </p>
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={() => handleChange('darkMode')}
              style={{ marginRight: '0.5rem', width: 'auto' }}
            />
            Dark Mode
          </label>
          <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '0.5rem' }}>
            Use dark theme (feature coming soon)
          </p>
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              checked={settings.autoRefresh}
              onChange={() => handleChange('autoRefresh')}
              style={{ marginRight: '0.5rem', width: 'auto' }}
            />
            Auto Refresh
          </label>
          <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '0.5rem' }}>
            Automatically refresh content when available
          </p>
        </div>

        <button onClick={clearCache} style={{ marginTop: '1rem', width: '100%' }}>
          🗑️ Clear Cache
        </button>
      </div>

      <div className="card">
        <h2>💾 Storage Information</h2>
        <p>Your settings are saved in browser local storage. Settings include:</p>
        <ul style={{ marginLeft: '1.5rem', marginTop: '1rem', lineHeight: '1.8' }}>
          <li>Notification preferences</li>
          <li>Theme selection</li>
          <li>Auto-refresh settings</li>
        </ul>
        <p style={{ marginTop: '1rem', color: '#666', fontSize: '0.9rem' }}>
          These settings persist across browser sessions and survive offline usage.
        </p>
      </div>

      <div className="card">
        <h2>📱 Install Information</h2>
        {navigator.standalone ? (
          <p style={{ color: '#4caf50' }}>
            ✅ <strong>App is installed!</strong> You're running this as a standalone PWA.
          </p>
        ) : (
          <p style={{ color: '#2196f3' }}>
            ℹ️ This app is currently running in the browser. Tap "Add to Home Screen" to install it as a PWA.
          </p>
        )}
      </div>

      <div className="card">
        <h2>🔄 Update & Refresh</h2>
        <p>The app uses a Service Worker for intelligent caching:</p>
        <ul style={{ marginLeft: '1.5rem', marginTop: '1rem', lineHeight: '1.8' }}>
          <li><strong>Network First:</strong> Always try to fetch fresh content</li>
          <li><strong>Fallback to Cache:</strong> Serve cached content if offline</li>
          <li><strong>Automatic Updates:</strong> New versions are fetched in the background</li>
        </ul>
        <p style={{ marginTop: '1rem', color: '#666', fontSize: '0.9rem' }}>
          Hard refresh (Cmd+Shift+R on Mac / Ctrl+Shift+R on Windows) to force fetch latest version.
        </p>
      </div>
    </div>
  );
}
