# NEXOV TECH Portfolio

A premium, human-centered portfolio for NEXOV TECH (India).

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment**:
   Create a `.env` file (or use the one provided) and update the following:
   - `VITE_FORMSPREE_ID`: Your Formspree ID for the contact form.
   - `VITE_NVIDIA_API_KEY`: Your NVIDIA AI API key for the chatbot.

3. **Run the project**:
   You need to run both the frontend and the AI proxy server:
   ```bash
   # Terminal 1: Frontend
   npm run dev

   # Terminal 2: AI Proxy
   npm run server
   ```

## Tech Stack
- **Frontend**: React, Vite, Framer Motion, Tailwind CSS
- **Icons**: Lucide React
- **AI**: NVIDIA Llama-3.3-70b (via local proxy)
- **Form**: Formspree
