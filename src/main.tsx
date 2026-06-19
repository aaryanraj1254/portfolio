import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LazyMotion } from "framer-motion";
import App from "./App";
import "./index.css";

// LazyMotion + the `m` component ship only the DOM animation feature set
// (variants, whileInView, gestures) instead of the full `motion` bundle — and
// `loadFeatures` pulls even that as a separate async chunk, keeping it out of
// the initial JS. `strict` makes any stray `motion.*` usage throw.
const loadFeatures = () => import("./motionFeatures").then((m) => m.default);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LazyMotion features={loadFeatures} strict>
      <App />
    </LazyMotion>
  </StrictMode>,
);
