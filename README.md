# Drive Health Analytics Dashboard

A comprehensive analytics dashboard for Drive Health app testing and performance metrics.

## Features

- 📊 Real-time test results visualization
- 🎨 Beautiful, animated UI with dark theme
- 📱 iOS and Android platform support
- 📈 Performance benchmarks and system metrics
- 🔄 Build comparison and previous day analysis
- 📄 PDF and Excel export capabilities
- 📅 Calendar-based date range selection (up to 6 months)

## Deployment to Netlify

### Method 1: Using Netlify CLI

1. Install Netlify CLI (if not already installed):
   ```bash
   npm install -g netlify-cli
   ```

2. Login to Netlify:
   ```bash
   netlify login
   ```

3. Deploy from the project directory:
   ```bash
   netlify deploy --prod
   ```

### Method 2: Using Netlify Web Interface

1. Go to [https://app.netlify.com](https://app.netlify.com)

2. Click "Add new site" → "Deploy manually"

3. Drag and drop the project folder or zip the folder and upload

### Method 3: Using Git Integration

1. Push your code to GitHub, GitLab, or Bitbucket

2. Go to Netlify and click "Import from Git"

3. Connect your repository

4. Set build settings:
   - Build command: (leave empty)
   - Publish directory: . (current directory)

5. Click "Deploy site"

## File Structure

```
projectManhattan2/
├── dashboard.html          # Main dashboard file
├── index.html              # Redirect to dashboard
├── netlify.toml           # Netlify configuration
└── README.md              # This file
```

## External Dependencies

The dashboard uses CDN-hosted libraries:
- Chart.js (for visualizations)
- jsPDF (for PDF exports)
- SheetJS (for Excel exports)
- Flatpickr (for date selection)

No build process is required - just deploy the HTML file!

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Notes

- All dependencies are loaded via CDN
- Works offline for viewing (after initial load)
- No server-side requirements needed
- Responsive design for all screen sizes

## License

© 2025 Drive Health

