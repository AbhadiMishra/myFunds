import { createRoot } from "react-dom/client";
import Home from "./pages/Home";
import "./index.css";
import { SpeedInsights } from "@vercel/speed-insights/next";

createRoot(document.getElementById("root")).render(
    <SpeedInsights>
        <Home />
    </SpeedInsights>,
);
