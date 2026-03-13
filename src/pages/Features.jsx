export default function Features() {
  const features = [
    {
      icon: '📱',
      title: 'Installable',
      description: 'Install directly to home screen without app store'
    },
    {
      icon: '🔌',
      title: 'Offline Support',
      description: 'Works offline thanks to service workers and caching'
    },
    {
      icon: '⚡',
      title: 'Fast Loading',
      description: 'Optimized for speed with caching and asset optimization'
    },
    {
      icon: '🔔',
      title: 'Push Notifications',
      description: 'Send notifications to users even when app is closed'
    },
    {
      icon: '🔒',
      title: 'Secure (HTTPS)',
      description: 'Served over HTTPS to ensure data security'
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Works seamlessly on mobile, tablet, and desktop'
    }
  ];

  return (
    <div className="page">
      <div className="card">
        <h1>PWA Features</h1>
        <p>Discover what makes Progressive Web Apps powerful:</p>
      </div>

      <div className="feature-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h2>🎯 Key Technologies</h2>
        <p>This PWA uses these modern web technologies:</p>
        <ul style={{ marginLeft: '1.5rem', marginTop: '1rem', lineHeight: '1.8' }}>
          <li><strong>Service Worker:</strong> Background script that intercepts network requests and manages caching</li>
          <li><strong>Web App Manifest:</strong> JSON file that tells the browser how to display the app when installed</li>
          <li><strong>React + Vite:</strong> Fast, modern frontend framework and build tool</li>
          <li><strong>React Router:</strong> Client-side routing for multiple pages</li>
        </ul>
      </div>

      <div className="card">
        <h2>⚙️ How Service Workers Work</h2>
        <p>Service Workers act as a proxy between your app and the network. They can:</p>
        <ul style={{ marginLeft: '1.5rem', marginTop: '1rem', lineHeight: '1.8' }}>
          <li>Intercept network requests</li>
          <li>Cache assets for offline use</li>
          <li>Serve cached content when offline</li>
          <li>Show offline pages when needed</li>
          <li>Handle background sync</li>
          <li>Deliver push notifications</li>
        </ul>
      </div>

      <div className="card">
        <h2>🔄 Caching Strategy</h2>
        <p>This app uses a <strong>"Network First"</strong> caching strategy:</p>
        <ol style={{ marginLeft: '1.5rem', marginTop: '1rem', lineHeight: '1.8' }}>
          <li>Try to fetch from the network</li>
          <li>If successful, cache the response for future use</li>
          <li>If network fails, serve from cache</li>
          <li>If nothing is cached, show an offline message</li>
        </ol>
      </div>
    </div>
  );
}
