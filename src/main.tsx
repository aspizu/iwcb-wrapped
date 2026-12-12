let root = document.querySelector("#root")
if (!root) {
  throw new Error("Missing #root element")
}
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

import {StrictMode} from "react"
import {createRoot} from "react-dom/client"

import {App} from "@/features/app"

import "@/styles/global.css"
