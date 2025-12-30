# Weird Music - Frontend

React frontend for Weird Music website, built with Vite, Tailwind CSS, Framer Motion, and shadcn/ui.

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **shadcn/ui** - UI component library
- **React Router** - Client-side routing

## Brand Colors

- **Deep Wax Purple** (`#5A2A83`) - Primary brand color
- **Pulp Ivory** (`#F7F4EF`) - Main background
- **Graphite Ink** (`#2C242F`) - Body text
- **Aged Brass** (`#C7A45B`) - Accent color
- **Soft Lavender** (`#A493C7`) - Secondary background

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── layout/           # Header, Footer, Navigation
│   ├── events/           # Event-related components
│   ├── artists/          # Artist-related components
│   ├── media/            # Media gallery components
│   └── contact/          # Contact form components
├── pages/                # Page components
├── lib/                  # Utilities (WordPress API client, ACF helpers)
├── styles/               # Theme and global styles
└── hooks/                # Custom React hooks
```

## Pages

- `/` - Home (featured events hero)
- `/events` - Events calendar and listings
- `/artists` - Artist directory
- `/media` - Photos, videos, podcasts
- `/blog` - Blog posts
- `/live-streams` - Live stream archive and upcoming
- `/studios` - Weird Music Studios info
- `/sweetheart-productions` - Sweetheart Productions info
- `/contact` - Contact form (multiple inquiry types)

## Connecting to WordPress (Future)

When ready to connect to WordPress:

1. **Set up WordPress** (Local by Flywheel or WPEngine)
2. **Install Required Plugins**:
   - ACF (Advanced Custom Fields)
   - ACF to REST API
   - Custom Post Type UI (optional)

3. **Create Custom Post Types**:
   - `events` - Event management
   - `artists` - Artist profiles
   - `media_items` - Media gallery items
   - `live_streams` - Live stream content

4. **Configure Environment Variables**:
   - Create `.env.local` for local development:
     ```
     VITE_WP_API_URL=http://your-site.local/wp-json/wp/v2
     ```
   - Create `.env.production` for production:
     ```
     VITE_WP_API_URL=https://your-wpengine-site.com/wp-json/wp/v2
     ```

5. **Update WordPress API Client**:
   - Implement `src/lib/wordpress.js` to fetch from WordPress REST API
   - Replace dummy data in page components with API calls
   - Use `src/lib/acf-helpers.js` to extract ACF field data

## Adding shadcn/ui Components

To add more shadcn/ui components, you can manually create them or use:

```bash
npx shadcn@latest add [component-name]
```

Components are stored in `src/components/ui/` and can be imported like:

```jsx
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub/GitLab
2. Import project in Vercel
3. Set environment variables
4. Deploy

The frontend will fetch data from your WordPress backend hosted on WPEngine.

## Notes

- Currently using dummy/mock data
- WordPress integration pending
- All pages are functional with placeholder content
- Brand colors are integrated throughout the UI
