# Progressive Web App (PWA) Demo

A simple, fully-functional Progressive Web App built with React and Vite, demonstrating PWA capabilities.

## Features

✅ **Installable** - Add to home screen like a native app
✅ **Offline Support** - Works offline with service worker caching
✅ **Multi-page** - Multiple pages with React Router
✅ **Responsive** - Works on mobile, tablet, and desktop
✅ **Fast** - Built with Vite for optimized performance
✅ **PWA Ready** - Complete manifest.json and service worker setup

## Tech Stack

- **React 18** - UI library
- **Vite** - Next-generation build tool
- **React Router 6** - Client-side routing
- **Service Workers** - Offline support & caching
- **Web App Manifest** - Install configuration

## Local Development

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Test Production Build Locally

```bash
npm run build
npm run preview
```

## PWA Features

### 1. Installation
- **iOS (Safari)**: Tap Share → Add to Home Screen
- **Android (Chrome)**: Menu → Install app
- Or click the install prompt that appears in the app

### 2. Offline Support
- Service Worker caches assets on first visit
- Uses "Network First" strategy: tries network, falls back to cache
- Browse cached pages offline

### 3. Service Worker
- Automatically registered in `public/sw.js`
- Handles caching, offline support, and background tasks
- Clear cache from Settings page

### 4. Web App Manifest
- Located at `public/manifest.json`
- Configures app name, icons, colors, and theme
- Enables "Add to Home Screen" feature

## File Structure

```
├── src/
│   ├── pages/           # Page components
│   ├── App.jsx         # Main app component
│   ├── App.css         # App styles
│   ├── main.jsx        # React entry point
│   └── index.css       # Global styles
├── public/
│   ├── manifest.json   # PWA manifest
│   ├── sw.js          # Service worker
│   └── index.html     # HTML entry point
├── vite.config.js     # Vite configuration
├── server.js          # Node server for production
├── render.yaml        # Render deployment config
└── package.json       # Dependencies
```

## Deployment

### Deploy to Render

1. Push your code to a git repository (GitHub, GitLab, etc.)

2. Go to [render.com](https://render.com) and sign up

3. Create a new Web Service and connect your repository

4. Render will automatically detect the `render.yaml` configuration

5. Your PWA will be live in a few minutes!

### Deploy to Vercel, Netlify, etc.

Most modern hosting platforms support Vite builds. Just:
1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy!

## Testing PWA Features

### Test Offline Mode
1. Open DevTools (F12)
2. Go to Application → Service Workers
3. Check "Offline"
4. Navigate around the app - it works offline!

### Test Caching
1. Open DevTools → Network tab
2. Reload the page
3. Check "Offline"
4. Reload again - assets load from cache

### Test Installation Prompt
- On Chrome/Android: Click "Install Now" button
- On Safari/iOS: Use Share → Add to Home Screen
- On desktop Chrome: Click install icon in address bar

## Customization

### Change App Name & Colors
Edit `public/manifest.json`:
```json
{
  "name": "Your App Name",
  "short_name": "Your App",
  "theme_color": "#667eea",
  "background_color": "#ffffff"
}
```

### Add App Icons
Replace icons in `public/` directory:
- `icon-192.png` - 192x192 icon
- `icon-512.png` - 512x512 icon
- `maskable-icon-192.png` - Maskable icon (192x192)
- `maskable-icon-512.png` - Maskable icon (512x512)
- `apple-touch-icon.png` - iOS home screen icon (192x192)

### Customize Pages
Edit files in `src/pages/`:
- `Home.jsx` - Home page
- `Features.jsx` - Features page
- `About.jsx` - About page
- `Settings.jsx` - Settings page

## Learning Resources

- [Web.dev - Progressive Web Apps](https://web.dev/progressive-web-apps/)
- [MDN - Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [MDN - Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)

## Next Steps

Enhance this PWA with:
- Push notifications using Web Push API
- Background sync for offline data submission
- Local storage for user preferences
- Camera or location access
- Shared data between tabs

## License

MIT - Feel free to use this for learning and projects!
