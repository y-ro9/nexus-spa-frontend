# 🖥️ Nexus SPA Frontend

A modern, high-performance Single Page Application (SPA) built with **React** and **Vite**. This repository is the frontend client of the **Nexus Fullstack System**, consuming a custom REST API to deliver a seamless content creation experience.

## 🚀 Features
- **Full CRUD Pipeline:** Create, Read, and Delete posts dynamically without page reloads.
- **Multipart Form Data:** Advanced file upload integration using `FormData` to send text and image payloads concurrently.
- **Optimistic UI:** Local DOM is mutated immediately after a delete request for a zero-latency user experience.
- **State Management:** Dynamic "Loading…" UI states and robust error boundaries to handle backend connection failures gracefully.
- **Responsive Design:** A sleek, dark-themed modern UI built with pure CSS.
- **Environment Driven:** API endpoints securely managed via Vite environment variables (`VITE_API_URL`).

## 🛠️ Tech Stack
- **Core:** React 18
- **Build Tool:** Vite
- **State Management:** React Hooks (`useState`, `useEffect`)
- **Styling:** Custom Vanilla CSS
- **Deployment:** Vercel

## 🔗 Related Repositories
- **Backend API:** [Nexus API Backend](https://github.com/y-ro9/nexus-api-backend)

## 💻 Local Setup

1. **Clone the repository:**
```bash
   git clone https://github.com/y-ro9/nexus-spa-frontend.git
   cd nexus-spa-frontend
```

2. **Install dependencies:**
```bash
    npm install
```

3. **Configure Environment Variables:**
    Create a `.env` file in the root directory:
```env
    VITE_API_URL=http://localhost:5000
    VITE_AUTHOR_ID=optional_default_author_id
```

4. **Start the development server:**
```bash
    npm run dev
```

    The SPA will be live at http://localhost:5173


## 🏗️ Architecture Notes

    The application uses an Error Boundary component to catch React rendering errors gracefully.

    Image uploads are handled without setting Content-Type headers, allowing the browser to automatically inject the multipart boundary.

---

## 🌍 Live Deployment

    Production App: 

Developed as part of the Fullstack System Integration Engineering Residency.

---