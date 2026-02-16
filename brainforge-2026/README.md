# BrainForge 2026

A modern, production-grade Next.js 14 application for AI-powered brain training games.

## 🚀 Features

- **Next.js 14 App Router**: Utilizing the latest React Server Components architecture.
- **TypeScript**: Strict type checking for robust code.
- **Tailwind CSS**: Utility-first CSS for rapid and beautiful UI development.
- **Clean Architecture**: Modular folder structure (`app/games`, `components`, `lib`) for scalability.
- **AI Integration**: Prepared for Google Gemini integration via secure API routes.

## 📂 Folder Structure

```
├── app/
│   ├── api/ai/         # Secure AI API endpoints
│   ├── dashboard/      # Game dashboard
│   ├── games/          # Individual game routes
│   │   ├── color-reaction/
│   │   ├── number-patterns/
│   │   ├── memory-grid/
│   │   ├── reflex-challenge/
│   │   └── critical-thinking/
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Landing page
├── components/
│   └── ui/             # Reusable UI components (shadcn/ui style)
├── lib/                # Utility functions
├── types/              # TypeScript definitions
├── public/             # Static assets
└── tests/              # Test files
```

## 🛠️ Getting Started

1.  **Clone the repository**
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Environment Setup**:
    Copy `.env.example` to `.env.local` and add your Gemini API Key.
    ```bash
    cp .env.example .env.local
    ```
4.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🤖 AI Integration

The application is set up to use Google's Gemini API.
- The API route is located at `app/api/ai/route.ts`.
- It securely handles API keys server-side.
- To implement:
    1. Get a Gemini API key from Google AI Studio.
    2. Add it to `.env.local`.
    3. Update the `route.ts` to call the Gemini API using the `google-generative-ai` SDK.

## ☁️ Deployment (Google Cloud Run)

This project includes a `Dockerfile` optimized for Next.js standalone output.

1.  **Build the Docker image**:
    ```bash
    docker build -t brainforge-2026 .
    ```
2.  **Run locally** (to test):
    ```bash
    docker run -p 3000:3000 brainforge-2026
    ```
3.  **Deploy to Cloud Run**:
    Push the image to Google Container Registry (GCR) or Artifact Registry and deploy to Cloud Run. Ensure you set the `GEMINI_API_KEY` environment variable in your Cloud Run service configuration.

## 📄 License

MIT
