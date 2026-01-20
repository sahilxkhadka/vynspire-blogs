import { BrowserRouter } from "react-router";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";

import App from "./App.tsx";

import { AuthProvider } from "./features/auth/context/provider.tsx";
import "./index.css";
import ErrorBoundary from "./app/error-boundary/index.tsx";
import { PostsProvider } from "./features/posts/context/provider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary
      fallback={
        <div className='flex h-dvh items-center justify-center'>
          Something went wrong.
        </div>
      }
    >
      <BrowserRouter>
        <AuthProvider>
          <PostsProvider>
            <App />
          </PostsProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
);
