// Split point: LazyMotion loads this as a separate async chunk, so the Framer
// animation feature set is kept out of the initial JS bundle.
export { domAnimation as default } from "framer-motion";
