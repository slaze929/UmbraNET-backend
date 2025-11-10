# UmbraNET Backend

Backend API for the UmbraNET project.

**Live URL:** https://umbranet-backend-production.up.railway.app

## Tech Stack

- Node.js
- Express
- CORS enabled for frontend communication

## Getting Started

```bash
# Install dependencies
npm install

# Run locally
npm start
```

## Deployment on Railway

This backend is deployed on [Railway](https://railway.app/).

### Required Environment Variables

Set these in your Railway project settings:

```
FRONTEND_URL=https://your-vercel-app.vercel.app
```

- `PORT` is automatically provided by Railway
- `FRONTEND_URL` should be set to your Vercel deployment URL for CORS

## API Endpoints

- `GET /` - Health check endpoint
