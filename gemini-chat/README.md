# Gemini Chat

A ChatGPT-like single-page application built with **Angular 22** that lets you chat with Google **Gemini**.
Everything runs in the browser: conversations are stored in `localStorage`, with no backend.

## Getting started

Requirements: Node.js (LTS) and the Angular CLI (`npm install -g @angular/cli@22`).

```bash
npm install
```

### Gemini API key

1. Create a free key at https://aistudio.google.com/apikey
2. Copy `src/app/gemini.config.example.ts` to `src/app/gemini.config.ts`
3. Put your key in `GEMINI_API_KEY` (and change `GEMINI_MODEL` if needed, e.g. `gemini-3.5-flash-lite`)

`src/app/gemini.config.ts` is ignored by Git: the key is never committed.

> ⚠️ A key in a front-end app can be read by anyone using the browser. That's fine for this local project;
> in production the key would be kept behind a server. On the free tier, Google may use your messages to
> improve its products: don't send personal data.

### Run

```bash
ng serve
```

Then open http://localhost:4200.

## Features

- Username form (required, 2–30 characters), kept in the browser and shown in the header; each user has their own conversations
- Create, list (newest first) and open conversations
- Chat with Gemini: the full conversation history is sent, with a loading state, a disabled send button and error messages
- Markdown answers (headings, lists, bold, links, tables) and code blocks with syntax highlighting and a **Copy** button
- Edit one of your messages and resend it: the following messages are replaced by the new answer
- Keyword search across all conversations (title and messages) and inside the open conversation
- Persistence in `localStorage`: nothing is lost on reload
- Routes: `/`, `/conversations`, `/conversations/:id`; unknown URLs and missing username redirect to `/`

## Bonus

- Delete a conversation
- Automatic dark theme (follows the system preference)

## Tech & libraries

- Angular 22: standalone components, signals, `@if`/`@for`, `input()`/`output()`, reactive forms, router with guard
- [marked](https://marked.js.org/) for Markdown rendering
- [highlight.js](https://highlightjs.org/) for code syntax highlighting
- Gemini REST API (`generateContent`) called with `HttpClient`
- HTML is rendered through Angular's built-in sanitizer (no `bypassSecurityTrustHtml`)

## Project structure

- `src/app/services/`: state (signals) and API calls (`UserService`, `ConversationService`, `GeminiService`, `ChatService`)
- `src/app/components/`: reusable display components (no API calls)
- `src/app/pages/`: routed pages (`HomePage`, `ConversationListPage`, `ConversationPage`)