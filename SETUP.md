# Spotify Analytics Tool - Setup Guide

## Overview

This application provides detailed analytics for your Spotify listening habits, including:

- **Top Tracks** (4 weeks, 6 months, 12 months)
- **Top Artists** (4 weeks, 6 months, 12 months)
- **Top Genres** (4 weeks)
- **Recently Played Tracks**
- Direct links to open tracks/artists in Spotify

## Quick Start

### 1. Create a Spotify App

1. Go to the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Log in with your Spotify account
3. Click "Create an app"
4. Fill in the details:
   - **App name**: "Spotify Analytics Tool" (or any name you prefer)
   - **App description**: "Personal analytics for Spotify listening habits"
   - **Redirect URI**: `http://localhost:5173/callback`
5. Save your **Client ID** and **Client Secret**

### 2. Environment Setup

1. Create a `.env` file in the root directory:

   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file and add your Spotify credentials:

   ```env
   SPOTIFY_CLIENT_ID=your_spotify_client_id_here
   SPOTIFY_CLIENT_SECRET=your_spotify_client_secret_here
   SPOTIFY_REDIRECT_URI=http://localhost:5173/callback
   ```

3. Update `wrangler.jsonc` with your Client ID:
   ```json
   "vars": {
     "SPOTIFY_CLIENT_ID": "your_spotify_client_id_here",
     "SPOTIFY_REDIRECT_URI": "http://localhost:5173/callback"
   }
   ```

### 3. Install Dependencies & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at: **http://localhost:5173**

## Features

### Authentication

- **OAuth 2.0 with PKCE**: Secure authentication flow
- **Session Management**: Automatic token handling and refresh
- **Privacy-focused**: No data is stored on external servers

### Analytics Dashboard

- **Time Range Selection**: Switch between 4 weeks, 6 months, and 12 months
- **Interactive Design**: Clean, responsive interface built with Tailwind CSS v4
- **Real-time Data**: Fresh data from Spotify Web API
- **Spotify Integration**: Direct links to open content in Spotify

### Data Visualization

- **Top Tracks**: Your most played songs with play counts
- **Top Artists**: Your favorite artists with follower counts
- **Genre Analysis**: Visual breakdown of your music taste
- **Recently Played**: Your latest listening history

## Technology Stack

- **Frontend**: React Router v7 + TypeScript
- **Styling**: Tailwind CSS v4 (latest stable release)
- **Deployment**: Cloudflare Workers
- **Authentication**: Spotify OAuth 2.0 with PKCE
- **API**: Spotify Web API

## Responsive Design

The application is fully responsive and works seamlessly on:

- Mobile devices
- Tablets
- Desktop computers

## Privacy & Security

- **Local Storage Only**: Your tokens are stored locally in your browser
- **No External Database**: No personal data is sent to external servers
- **Secure OAuth Flow**: Uses PKCE (Proof Key for Code Exchange) for enhanced security
- **Read-Only Access**: Only requests permission to read your Spotify data

## Deployment

For production deployment:

1. Update the redirect URI in your Spotify app settings
2. Update `wrangler.jsonc` with your production URL
3. Deploy to Cloudflare Workers:
   ```bash
   npm run deploy
   ```

## Support

If you encounter any issues:

1. Check that your Spotify app credentials are correct
2. Ensure your redirect URI matches exactly (including trailing slashes)
3. Verify you have the necessary Spotify permissions
4. Check the browser console for error messages

## Enjoy Your Music Analytics!

Start exploring your Spotify listening habits and discover new insights about your music taste!
