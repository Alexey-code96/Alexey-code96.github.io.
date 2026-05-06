# Social Media App - GitHub Pages Version

A static frontend version of the social media application suitable for GitHub Pages deployment.

## Features

- 🎨 Modern React-based UI with responsive design
- 👥 User authentication (mock implementation)
- 💬 Chat interface
- 📺 Channels and groups
- 🌙 Dark/Light theme support
- 🌍 Multiple language support

## Demo Mode

This version uses mock data and simulated API responses since GitHub Pages only supports static sites. The app includes:

- Mock user authentication
- Sample channels, groups, and chats
- Simulated real-time features (without actual backend)

## Deployment

### Automatic Deployment with GitHub Actions

1. Push this code to your GitHub repository
2. Go to repository Settings > Pages
3. Select "GitHub Actions" as the source
4. The `.github/workflows/deploy.yml` will automatically build and deploy

### Manual Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to GitHub Pages

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

```
├── src/
│   ├── components/     # React components
│   ├── pages/         # Page components
│   ├── context/       # React context providers
│   ├── hooks/         # Custom React hooks
│   ├── api/           # Mock API client
│   └── locales/       # Translation files
├── dist/              # Built files (for deployment)
└── README.md
```

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and development server
- **React Router** - Client-side routing
- **CSS3** - Styling with custom properties for theming

## Notes

- This is a frontend-only version suitable for static hosting
- All backend functionality is mocked for demonstration purposes
- Real-time features are simulated (no WebSocket connection)
- File uploads are disabled in this version

## License

MIT License
