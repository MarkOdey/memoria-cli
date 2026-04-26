# Memoria CLI

Vue 3 web client for the Memoria biographical interview system.

## Setup

### Prerequisites
- Node.js 18+
- memoria-api running on `http://localhost:3300`

### Install and run

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## Views

| Path | Description |
|------|-------------|
| `/` | Create a new subject (name, DOB, birthplace) |
| `/interview/:subjectId` | Answer interview questions one at a time |
| `/story/:subjectId` | Generate and read the full biography draft |

## Stack
- **Vue 3** with `<script setup>` composition API
- **Vite** — dev server and build tool
- **Vue Router** — client-side routing
- **Pinia** — state management (`stores/subject.js`)
- **Axios** — HTTP client talking to the API at `localhost:3300`
- Minimal custom CSS — no UI framework

## Project Structure

```
src/
  api.js          # Axios instance (baseURL: http://localhost:3300)
  main.js         # App entry point
  App.vue         # Root layout + global styles
  router/
    index.js      # Route definitions
  stores/
    subject.js    # Pinia store: currentSubject, currentQuestion, story
  views/
    HomeView.vue
    InterviewView.vue
    StoryView.vue
```

## Running the full stack

1. Start the API:
   ```bash
   cd ../memoria-api
   cp .env.example .env   # add your ANTHROPIC_API_KEY
   docker-compose up --build
   ```

2. Start the client:
   ```bash
   npm install
   npm run dev
   ```

3. Open `http://localhost:5173`, enter a subject's details, and begin the interview.
