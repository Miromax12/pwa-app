export default function About() {
  return (
    <div className="page">
      <div className="card">
        <h1>About This PWA</h1>
        <p>A demonstration of Progressive Web App capabilities built with React and Vite.</p>
      </div>

      <div className="card">
        <h2>📚 What We Built</h2>
        <p>
          This is a simple yet complete PWA that demonstrates the core capabilities of progressive web applications. It includes:
        </p>
        <ul style={{ marginLeft: '1.5rem', marginTop: '1rem', lineHeight: '1.8' }}>
          <li>A working Service Worker that caches assets</li>
          <li>Proper Web App Manifest configuration</li>
          <li>Multi-page navigation with React Router</li>
          <li>Responsive design that works on all devices</li>
          <li>Install prompts on supported browsers</li>
          <li>Offline-first approach with network fallback</li>
        </ul>
      </div>

      <div className="card">
        <h2>🛠️ Tech Stack</h2>
        <dl style={{ marginTop: '1rem', lineHeight: '1.8' }}>
          <dt><strong>React 18</strong></dt>
          <dd style={{ marginLeft: '1rem', marginBottom: '1rem' }}>Modern UI library for building interactive components</dd>

          <dt><strong>Vite</strong></dt>
          <dd style={{ marginLeft: '1rem', marginBottom: '1rem' }}>Next-generation build tool with instant HMR</dd>

          <dt><strong>React Router 6</strong></dt>
          <dd style={{ marginLeft: '1rem', marginBottom: '1rem' }}>Client-side routing for single-page application</dd>

          <dt><strong>Service Workers</strong></dt>
          <dd style={{ marginLeft: '1rem', marginBottom: '1rem' }}>W3C standard for background scripts and offline support</dd>
        </dl>
      </div>

      <div className="card">
        <h2>🌐 Browser Support</h2>
        <p>This PWA works best on modern browsers that support:</p>
        <ul style={{ marginLeft: '1.5rem', marginTop: '1rem', lineHeight: '1.8' }}>
          <li>Service Workers (Chrome, Firefox, Safari, Edge)</li>
          <li>Web App Manifest (Chrome, Edge, Android browsers)</li>
          <li>PWA installation (Chrome, Edge, newer Safari)</li>
          <li>ES6+ JavaScript features</li>
        </ul>
      </div>

      <div className="card">
        <h2>💡 Learning Resources</h2>
        <ul style={{ marginLeft: '1.5rem', marginTop: '1rem', lineHeight: '1.8' }}>
          <li><a href="https://web.dev/progressive-web-apps/" style={{ color: '#667eea' }}>Web.dev - Progressive Web Apps</a></li>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps" style={{ color: '#667eea' }}>MDN - Progressive Web Apps</a></li>
          <li><a href="https://react.dev/" style={{ color: '#667eea' }}>React Documentation</a></li>
          <li><a href="https://vitejs.dev/" style={{ color: '#667eea' }}>Vite Documentation</a></li>
        </ul>
      </div>

      <div className="card">
        <h2>🎓 What's Next?</h2>
        <p>To enhance this PWA further, you could add:</p>
        <ul style={{ marginLeft: '1.5rem', marginTop: '1rem', lineHeight: '1.8' }}>
          <li>Push notifications using Web Push API</li>
          <li>Background sync for offline data submission</li>
          <li>Shared data between tabs using BroadcastChannel API</li>
          <li>Local storage for persisting user preferences</li>
          <li>Camera or location access (with permissions)</li>
          <li>Add to home screen analytics</li>
        </ul>
      </div>
    </div>
  );
}
