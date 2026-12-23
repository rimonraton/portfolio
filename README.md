# Md. Motaharul Islam — Portfolio

Personal engineering portfolio for **Md. Motaharul Islam**, Senior Full-Stack & AI Systems Architect (8+ years of experience) building enterprise SaaS platforms, real-time AI voice & multimodal systems, serverless cloud backends, and cross-platform web, desktop, and mobile apps (Play Store, App Store, and TestFlight).

Built with a responsive light/dark design system (`ThemeContext`), interactive **Blog** (`/blog`), live **API Playground** (`/api-playground`), and **Supabase** `project_videos` modal previews.

## Featured Projects

### 1. Enterprise Hospital Management System (HMS)
- **Live System:** [hms.darcoltd.com](https://hms.darcoltd.com) *(Enterprise / Private Source — Case Study)*
- **Architecture:** Multi-service, plugin-based HMS built with NestJS 11, React 19, Ant Design 6, PostgreSQL 16, Redis 7, Python FastAPI, Docker Compose, and GitHub Actions CI matrix builds.
- **Highlights:** 602 backend TypeScript files, 75 REST controllers, 148 TypeORM entities, 193 frontend TS/TSX modules, 9 dynamic plugins (`billing`, `biometric`, `hr`, `lab`, `payroll`, `pharmacy`, `pricing`, `radiology`, `smart-rx`), zero-footprint pluggable IPD/ADT & ER modules with Redis runtime kill switches, real-time AI voice helpdesk & clinical copilot microservice (FastAPI + Google Gemini Live API + Google ADK) with PHI redaction, facial biometric & NID OCR microservice (dlib, Tesseract, Redis, MinIO), Manchester Triage Scale (P1–P5), NEWS2/PEWS scoring, HL7/FHIR ADT events, interactive Three.js 3D anatomy viewer, Smart Rx with DDI checks, WhatsApp integration (OpenWA), and runtime UI label customization.

### 2. SERENIMiND — Full-Stack Web, Mobile & AI Voice Platform
- **Live Platform:** [serenimind.com](https://serenimind.com) *(Web/PWA · iOS TestFlight v21 · Android)*
- **Architecture:** Behavioral health & addiction recovery SaaS spanning a 4-role clinical web/PWA portal (System Admin, Clinic Admin, Clinician, Patient), an offline-first React Native (Expo SDK 58) companion app, and an AWS Amplify serverless backend (15 Lambda functions, AppSync GraphQL, DynamoDB, Cognito RBAC).
- **Highlights:** 309 web TS/TSX files, 79 mobile/voice-agent TS/TSX files, full-duplex AI Voice Check-in (`react-native-webrtc`, AWS KVS TURN signaling, Amazon Bedrock Nova 2.5 Sonic with 7 clinical tool calls, barge-in handling, and Bedrock Guardrails), deterministic clinical review rules engine feeding verified metrics into Amazon Bedrock (Claude) for summaries, versioned notes, and PDF export, offline-first mobile storage (MMKV + NetInfo sync queue), Face ID/biometric lock, FCM/Notifee push notifications, and a public streaming RAG AI Knowledge Hub.

### 3. EchoType — Cross-Platform Bilingual AI Voice Dictation Desktop App
- **Distribution:** Private / Office Desktop App (`v0.1.0` — Windows `.exe` NSIS installer & macOS `.dmg`)
- **Architecture:** Wispr Flow-inspired Electron + React 19 + TypeScript desktop dictation app for bilingual Bangla, English, mixed Banglish code-switching, and live Bangla-to-English corporate translation inside any app without stealing focus or overwriting the clipboard.
- **Highlights:** ~15,500+ lines across 50 files, 4-provider AI failover engine (Google Gemini Live, Groq Whisper, Deepgram Live, AssemblyAI) with Gemini multi-key rotation and WAV failover, zero-leak BYOK key storage via Electron `safeStorage` strictly in the Main Process, zero-clip 16kHz PCM `AudioWorklet` capture with a 512KB FIFO ring buffer, native OS Hold-to-Talk/Hybrid hotkeys (`uiohook-napi`), draggable non-focus-stealing waveform pill, clipboard-safe Unicode auto-paste (Win32 `SendInput` C# P/Invoke worker & macOS Apple Events), 4-tab productivity dashboard (History, Custom Dictionary, Unicode-safe Voice Snippets, Settings), and 127 passing Vitest tests across 12 suites.

## Tech Stack

- **Frontend:** React, TypeScript, Vite, React Router
- **Styling & UI:** Tailwind CSS, Lucide React, dark/light theme (`ThemeContext`)
- **Backend / Data:** Supabase (`project_videos`, `blog_posts`, `api_demos`, Edge Functions `api-proxy`)

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Configure local environment variables
cp .env.example .env

# 3. Start the Vite dev server
npm run dev
```

### Build & Quality Checks

```bash
# Type-check with TypeScript
npm run typecheck

# Lint with ESLint
npm run lint

# Create production bundle in dist/
npm run build

# Preview production build locally
npm run preview
```

## Environment Variables

Copy [`.env.example`](.env.example) to `.env` and provide your Supabase project credentials locally:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

> **Security Note:** `.env.example` contains placeholder values only. `.env` is ignored by Git—never commit real API keys, service credentials, or secrets to version control.
