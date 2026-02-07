/**
 * @file main.tsx
 * @description React application with Bootstrap that mounts the root and configures
 * client-side routing.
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
