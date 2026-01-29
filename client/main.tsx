/*
 * File: main.tsx
 * Description: Entrypoint that mounts the React application and wraps
 * it with BrowserRouter for client-side routing.
 */
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import './styles/styles.css';

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
