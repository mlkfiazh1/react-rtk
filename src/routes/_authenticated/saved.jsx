import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/saved")({
  component: SavedPage,
});

function SavedPage() {
  return (
    <section>
      <h2 className="mb-2 text-2xl font-semibold">Saved applications</h2>
      <p className="text-muted dark:text-slate-400">
        Only visible when authenticated.
      </p>
    </section>
  );
}