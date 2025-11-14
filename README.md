# AI Chat Application  

A fully responsive AI chat application built using **React**, **Tailwind CSS**, and any **LLM API** such as Google Gemini. The app supports multiple chat sessions, message persistence, markdown rendering, animated UI, and more.

---

## 🚀 Features

### **Core Functionality**

* Create and manage multiple chat sessions
* Send messages and get AI responses from an LLM API (Gemini-compatible structure)
* Animated message entry and new-message highlight effects
* Markdown rendering for AI responses
* Retry failed messages
* Delete chat sessions with confirmation
* Rename chats inline
* Export/download chat session as JSON
* Auto-scroll on new messages
* Typing indicator for AI responses
* Timestamp for each message

### **Responsive Layout**

* Desktop: Sidebar + ChatWindow appear side-by-side
* Mobile: Slide-in sidebar drawer with backdrop
* Hamburger menu to open the sidebar

### **Data Persistence**

* Sessions, messages, active session stored in `localStorage`
* Debounced storage for performance
* State restored when reloading the app

### **Tech Used**

* React (functional components + hooks)
* Tailwind CSS
* React Context API (for shared state)
* Vite (fast dev environment)
* Lucy Icons (beautiful icon set)
* react-markdown + remark-gfm
* LocalStorage persistence

---

## 📦 Installation

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/ai-chat-app.git
cd ai-chat-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create a `.env` file in the project root

```env
VITE_LLM_API_URL=https://your-llm-endpoint.com/v1/generate
VITE_LLM_API_KEY=your_api_key_here
```

Example for **Google Gemini**:

```env
VITE_LLM_API_URL=https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent
VITE_LLM_API_KEY=YOUR_GEMINI_API_KEY
```

### 4. Run the application

```bash
npm run dev
```

Visit the app at:

```
http://localhost:5173
```

---

## 🧠 How AI Integration Works

* All AI calls are made via `utils/callLLM.js`
* If no ENV variables are set, a **mock AI** reply is generated
* Errors automatically mark the AI message as `failed`
* Retry button resends the request

---

## 📝 Design Decisions & Assumptions

### **1. Modular Architecture**

The application was intentionally split into small, meaningful components:

* Easier maintenance
* Reusability
* Cleaner development workflow

### **2. Context API Instead of Redux/Zustand**

Chosen because:

* Simpler
* Built into React
* Perfect for medium-scale apps

### **3. LocalStorage for Persistence**

* Lightweight
* No backend required
* Debounced writes to avoid performance issues

### **4. Mobile-first Sidebar Drawer**

* Smooth slide-in animation
* Backdrop blur layer
* Prevent scroll bleed

### **5. AI Mocking When No Key Available**

* Ensures the app runs even without an API key
* Helps during offline or test environments

### **6. Message Animations for Better UX**

* New-message highlight (focus attention)
* Emoji floating animation in empty state

### **7. Gemini-Compatible API Wrapper**

Payload structure was designed to:

* Work with Gemini's `generateContent` endpoint
* Be easily replaceable for other LLM providers
