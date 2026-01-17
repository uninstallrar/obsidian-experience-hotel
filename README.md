# Aurum Stay - Luxury Hotel Experience

[aureliabutton]

Aurum Stay is a high-end, visually breathtaking hotel landing page designed to evoke a sense of exclusivity and tranquility. It serves as the digital front door for a luxury boutique hotel, built as a single-page experience with React, Tailwind CSS, and Framer Motion for sophisticated animations.

The application features a robust backend powered by Cloudflare Workers and Durable Objects, managing content for Rooms, Services, and storing incoming Contact Messages.

## Features

- **Immersive Hero Section**: A full-viewport height cinematic experience with elegant typography and smooth animations.
- **Rooms Showcase**: An interactive grid of available suites. Clicking a room opens a detailed modal with extended amenities and booking options.
- **Services & Amenities**: A visually rich section using iconography and layout shifts to present services like Spa, Fine Dining, and Concierge.
- **Pricing & Packages**: Dedicated section outlining tier-based pricing and special packages.
- **Functional Contact Form**: Real-time reservation inquiries powered by Cloudflare Workers and Durable Objects.
- **Responsive Design**: Flawless layouts across mobile, tablet, and desktop devices.
- **Visual Excellence**: Minimalist luxury aesthetic using a Gold/Black/White palette and Framer Motion interactions.

## Technology Stack

**Frontend:**
- React 18
- Tailwind CSS (v3)
- Framer Motion (Animations)
- Shadcn UI (Component Library)
- Lucide React (Icons)
- React Router DOM

**Backend:**
- Cloudflare Workers
- Hono (Web Framework)
- Durable Objects (State & Persistence)

**Tooling:**
- Vite
- Bun
- Wrangler

## Prerequisites

Before you begin, ensure you have the following installed:
- [Bun](https://bun.sh/) (v1.0.0 or higher)
- [Node.js](https://nodejs.org/) (v18 or higher)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd aurum-stay
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

## Development

To start the development server with hot reload:

```bash
bun run dev
```

This will start the Vite development server, typically at `http://localhost:5173`.

## Deployment

[aureliabutton]

To deploy the application manually to your Cloudflare account:

1. Login to Cloudflare (if not already logged in):
   ```bash
   npx wrangler login
   ```

2. Deploy the worker and frontend assets:
   ```bash
   bun run deploy
   ```

This command builds the frontend and deploys the worker using the configuration in `wrangler.jsonc`.

## Project Structure

- `src/`: Frontend source code (React components, pages, hooks).
  - `components/`: Reusable UI components (Shadcn) and layout elements.
  - `pages/`: Main application views.
  - `lib/`: Utilities and API clients.
- `worker/`: Backend source code.
  - `index.ts`: Worker entry point.
  - `user-routes.ts`: API route definitions.
  - `entities.ts`: Durable Object entity definitions (Rooms, Services, Messages).
- `shared/`: Types and mock data shared between frontend and backend.

## Architecture

The project uses a unified architecture where the frontend and backend live in the same repository.
- **Data Flow**: The React frontend communicates with the Hono-based Worker API via `/api/*` endpoints.
- **Persistence**: Data is stored in Cloudflare Durable Objects. The project uses a `GlobalDurableObject` pattern to manage multiple entities (Users, Chats, Rooms) efficiently within a single worker binding.

## License

This project is licensed under the MIT License.