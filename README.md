# Admin Dashboard

This is a React admin dashboard built with Vite, featuring user management, plan management, and more.

## Tech Stack

- React 19
- Vite
- React Router
- Axios
- Lucide React (icons)
- ESLint

## Development

```bash
npm install
npm run dev
```

## Building

```bash
npm run build
npm run preview
```

## Deployment to Netlify

This project is configured for easy deployment to Netlify:

1. Push your code to a Git repository (GitHub, GitLab, etc.)
2. Connect your repository to Netlify
3. Netlify will automatically detect the `netlify.toml` configuration and deploy your app
4. The build command is `npm run build` and the publish directory is `dist`

### Manual Deployment

You can also deploy manually by:
1. Running `npm run build`
2. Dragging the `dist` folder to Netlify's deploy page

## Environment Variables

Make sure to set any required environment variables in your Netlify dashboard under Site Settings > Environment Variables.
