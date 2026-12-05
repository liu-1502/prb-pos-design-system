import { createRoot } from "react-dom/client";
import "@/styles/theme.css";
import "@/styles/components.css";
import "./docs.css";
import { App } from "./app";

createRoot(document.getElementById("root")!).render(<App />);
