# Project Handover: Livestock Health Monitor

This document outlines the necessary information for the web team to take over and maintain the Livestock Health Monitor project.

## 🚀 Deployment Info
- **Platform**: Vercel
- **Framework**: Next.js 14 (App Router)
- **Deployment URL**: [Your Vercel URL here]

## 🛠 Tech Stack
- **Frontend**: Next.js, React, Tailwind CSS
- **Language**: TypeScript
- **AI Integrations**: 
  - **Groq SDK**: Used for fast inference.
  - **Gemini API**: Used for image analysis/vision tasks.
  - **Tavily API**: Used for web search/research capabilities.

## 🔑 Environment Variables
The following environment variables MUST be configured in Vercel (and local `.env.local`):

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | API Key for Google Gemini |
| `GROQ_API_KEY` | API Key for Groq Cloud |
| `TAVILY_API_KEY` | API Key for Tavily Search |

> [!IMPORTANT]
> Ensure these keys are added to the Vercel Project Settings -> Environment Variables.

## 💻 Local Development
To run the project locally:

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd livestock-doc
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env.local` file in the root and add the keys mentioned above.

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the result.

## 📂 Project Structure
- `app/`: Next.js App Router pages and API routes.
- `components/`: React components (UI elements).
- `lib/`: Utility functions, API clients, and shared logic.
- `scratch/`: Temporary test scripts for AI model verification.

## 🏗 Build & Test
- **Build**: `npm run build`
- **Lint**: `npm run lint`
- **Start Production**: `npm run start`
