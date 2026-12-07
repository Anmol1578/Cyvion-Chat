<div align="center">

# Cyvion-Chat

**A calm, real-time messaging platform built with React, Express, Socket.IO, MongoDB, and Clerk.**

[![React](https://img.shields.io/badge/React-19-18181B?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev)
[![Express](https://img.shields.io/badge/Express-5-18181B?style=flat-square&logo=express&logoColor=white)](https://expressjs.com)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4.8-18181B?style=flat-square&logo=socketdotio&logoColor=white)](https://socket.io)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-18181B?style=flat-square&logo=mongodb&logoColor=47A248)](https://www.mongodb.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-18181B?style=flat-square&logo=tailwindcss&logoColor=06B6D4)](https://tailwindcss.com)
[![Clerk](https://img.shields.io/badge/Auth-Clerk-18181B?style=flat-square&logo=clerk&logoColor=white)](https://clerk.com)

[Live Demo](https://cyvion-chat.onrender.com) · [Features](#-features) · [Tech Stack](#-tech-stack) · [Getting Started](#-getting-started) · [API & Socket Events](#-api--socket-events)

</div>

---

## Overview

**Cyvion-Chat** pairs a warm, distraction-free editorial interface with fast WebSocket messaging. It ships as a full-stack monolith where a Vite-built React 19 SPA is served alongside an Express 5 + Socket.IO API, backed by MongoDB and Clerk authentication.

---

## ✨ Features

### Messaging & Real-Time Sync
- **Instant Messaging** — Bi-directional message delivery via Socket.IO without page refreshes, with automatic duplicate protection and race-condition guards when switching threads.
- **Live Presence & Online Strip** — Real-time online/offline indicators across the sidebar, conversation header, and a quick **Active now** avatar strip.
- **Live Typing Indicators** — Emits `typing` / `stopTyping` socket events so peers see `Typing…` in real time.
- **Unread Badges & Filters** — Tracks unread message counts for non-active conversations and lets you filter chats by **All**, **Online**, or **Unread**.
- **Media Sharing & Lightbox** — Upload images and videos via Multer + ImageKit with optimized delivery transforms and click-to-preview image lightbox.

### Interface & Personalization
- **3-Zone Workspace Dashboard** — Full-viewport layout featuring a dedicated navigation rail (`ChatNavRail`), layered sidebar (`ChatSidebar`), and architectural blueprint backdrop (`MessageList` & `NoConversationPlaceholder`).
- **Editorial Auth Experience** — Full-page Sign In / Register flow with `Plus Jakarta Sans` + `Instrument Serif` typography and light/dark mode support.
- **Theme & Accent Presets** — Switch between Light and Dark modes and customize accent colors inside the dashboard via `ThemeContext` and HeroUI theme presets.
- **Grouped Message Bubbles & Date Dividers** — Consecutive messages from the same sender group cleanly with `Today`, `Yesterday`, and formatted date separators.
- **Tactile Audio Feedback** — Optional keyboard and send sound effects toggleable from the workspace rail.

### Backend & Deployment
- **Clerk Auth + Auto-Sync** — Route protection via `@clerk/express` (`protectRoute`) that automatically upserts signed-in Clerk users into MongoDB if missing, plus webhook sync (`/api/webhooks/clerk`).
- **Database Seeding** — Built-in sample user seed script (`backend/src/seeds/user.seed.js`) for quick local testing.
- **Multi-Stage Docker Build** — Lean production image serving both the compiled frontend (`public/`) and backend (`dist/`) from a single container.

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| **React 19** + **Vite 8** | UI rendering & fast dev/build pipeline |
| **React Router v8** | Client-side routing (`/` and `/auth`) |
| **HeroUI v3** + **Tailwind CSS v4** | Component primitives & utility styling |
| **Zustand 5** | Global auth & chat state management |
| **Socket.IO Client** | Real-time messaging, presence & typing events |
| **Clerk React** | Sign-in, sign-up & user profile management |
| **Axios** | API requests with credentialed auth |
| **Lucide React** & **react-hot-toast** | Crisp iconography & toast notifications |

### Backend
| Technology | Purpose |
|---|---|
| **Node.js 22+** & **Express 5** | REST API & static SPA serving |
| **Socket.IO 4.8** | Real-time WebSocket server |
| **MongoDB** & **Mongoose 9** | Document database & schema modeling |
| **Clerk Express / Backend** | Session auth middleware & webhook verification |
| **Multer** & **ImageKit** | Multipart upload handling & cloud media CDN |
| **Cron** | Scheduled background jobs in production |

---

## 📁 Project Structure

```text
Cyvion-Chatapp/
├── backend/
│   ├── src/
│   │   ├── controllers/        # auth.controller.js, message.controller.js
│   │   ├── lib/                # db.js, socket.js, imagekit.js, cron.js
│   │   ├── middleware/         # auth.middleware.js, upload.middleware.js
│   │   ├── models/             # user.model.js, message.model.js
│   │   ├── routes/             # auth.route.js, message.route.js
│   │   ├── seeds/              # user.seed.js
│   │   ├── webhooks/           # clerk.webhook.js
│   │   └── index.js            # Express + Socket.IO entry point
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── public/                 # favicon.svg, sounds/
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/           # AuthActionPanel, AuthCardShell, AuthHeader, AuthHeroPanel
│   │   │   ├── chat/           # ChatNavRail, ChatSidebar, ChatHeader, MessageList,
│   │   │   │                   # MessageBubble, MessageVideo, ChatComposer,
│   │   │   │                   # ConversationRow, NoConversationPlaceholder, AvatarWithOnlineIndicator
│   │   │   ├── AppLogo.jsx     # Custom vector brand mark
│   │   │   ├── PageLoader.jsx  # Full-page loading screen
│   │   │   ├── ThemePresetPicker.jsx
│   │   │   └── ThemeToggle.jsx
│   │   ├── context/            # ThemeContext.jsx, theme.js
│   │   ├── data/               # herouiThemePresets.js
│   │   ├── hooks/              # useKeyboardSound, useMediaQuery, useScrollToBottom, useSelectedConversation
│   │   ├── lib/                # axios.js, imagekit.js, utils.js
│   │   ├── pages/              # AuthPage.jsx, ChatPage.jsx
│   │   ├── store/              # useAuthStore.js, useChatStore.js
│   │   ├── styles/             # heroui-theme-presets.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env
│   ├── index.html
│   └── package.json
│
├── Dockerfile                  # 3-stage production build (frontend -> backend -> runtime)
└── README.md
```

---

## 🔌 API & Socket Events

### REST Endpoints
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/health` | Public | Health check (`{ ok: true }`) |
| `POST` | `/api/webhooks/clerk` | Svix Signature | Syncs Clerk `user.created`, `user.updated`, `user.deleted` |
| `GET` | `/api/auth/check` | Protected | Returns (and auto-syncs if needed) the current user |
| `GET` | `/api/messages/users` | Protected | Lists all other users for the People directory |
| `GET` | `/api/messages/conversations` | Protected | Lists conversation partners sorted by latest message |
| `GET` | `/api/messages/:id` | Protected | Fetches message history with user `:id` |
| `POST` | `/api/messages/send/:id` | Protected | Sends a text message or `media` upload to user `:id` |

### Socket.IO Events
| Event | Direction | Description |
|---|---|---|
| `getOnlineUsers` | Server → Client | Broadcasts array of currently connected user IDs |
| `newMessage` | Server → Client | Delivers a new message in real time to the receiver |
| `typing` / `stopTyping` | Client → Server | Notifies the server when a user starts or stops typing |
| `userTyping` / `userStoppedTyping` | Server → Client | Updates the `Typing…` indicator in the peer's chat header |

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)
```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
FRONTEND_URL=http://localhost:5173
NODE_ENV=development

# Clerk
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
CLERK_WEBHOOK_SIGNING_SECRET=your_clerk_webhook_signing_secret

# ImageKit
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

### Frontend (`frontend/.env`)
```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js v22+**
- **MongoDB** (Atlas or local instance)
- **Clerk** application keys
- **ImageKit** private key (for image/video uploads)

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/Anmol1578/Cyvion-Chat.git
   cd Cyvion-Chat
   ```

2. **Install & run the backend**
   ```bash
   cd backend
   npm install
   # configure backend/.env
   npm run dev
   ```

3. **(Optional) Seed sample users**
   ```bash
   cd backend
   node src/seeds/user.seed.js
   ```

4. **Install & run the frontend**
   ```bash
   cd frontend
   npm install
   # configure frontend/.env
   npm run dev
   ```

- Frontend dev server: `http://localhost:5173`
- Backend API & Socket.IO server: `http://localhost:3000`

### Docker (Production)

```bash
docker build \
  --build-arg VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key \
  -t cyvion-chat .

docker run -p 3001:3001 --env-file backend/.env cyvion-chat
```

The containerized app is served at `http://localhost:3001`.

---

## 🔒 Security

- Protected routes validate Clerk sessions via `protectRoute` (`@clerk/express`).
- Clerk webhook payloads are verified against raw request bodies using `CLERK_WEBHOOK_SIGNING_SECRET`.
- CORS is restricted to `FRONTEND_URL` with credentials enabled.
- Production Docker image runs as the non-root `node` user.

---

## 📄 License

Licensed under the **ISC License**.
