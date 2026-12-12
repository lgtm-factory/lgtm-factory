import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Layout from "@/components/Layout";
import "@/globals.css";

export function render(page: React.ReactNode) {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <Layout>{page}</Layout>
    </StrictMode>,
  );
}
