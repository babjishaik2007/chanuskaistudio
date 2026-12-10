import { createFileRoute, redirect } from "@tanstack/react-router";

// The rate card page was removed; old links land on the home page.
export const Route = createFileRoute("/rate-card")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
