import { notFound } from "next/navigation";

// Any unknown path under /en or /pl lands here and renders the 404 page.
export default function CatchAll() {
  notFound();
}
