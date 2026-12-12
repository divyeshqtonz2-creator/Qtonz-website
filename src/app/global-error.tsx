"use client";

/** Last-resort boundary for errors in the root layout. Must render its own <html>/<body>. */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          background: "#0a0b0d",
          color: "#f3f2ed",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div role="alert" style={{ padding: 32, maxWidth: 520 }}>
          <p style={{ letterSpacing: "0.3em", fontSize: 12, textTransform: "uppercase", color: "#c8f43a" }}>Qtonz</p>
          <h1 style={{ fontSize: 36, margin: "16px 0" }}>Something went wrong.</h1>
          <p style={{ color: "#8b9099" }}>
            Please try again in a moment.{error.digest ? ` Reference: ${error.digest}` : ""}
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: 24,
              padding: "14px 28px",
              borderRadius: 999,
              border: 0,
              background: "#c8f43a",
              color: "#0a0b0d",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
