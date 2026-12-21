"use client";

import Script from "next/script";
import { site } from "@/lib/content";

function Fallback({ href }) {
  return (
    <p className="scheduler-fallback">
      Calendar not loading? <a href={href} target="_blank" rel="noopener noreferrer">Open it in a new tab</a>.
    </p>
  );
}

export default function SchedulerEmbed() {
  const base = site.bookingEmbedUrl;
  if (!base) {
    return (
      <div className="calendar-placeholder">
        <h3>Your booking calendar will appear here</h3>
        <p>Open <code>lib/content.js</code>, choose <code>SCHEDULER</code> ("acuity" or "calendly") and paste your link.</p>
      </div>
    );
  }
  if (site.scheduler === "calendly") {
    let src = base;
    try {
      const u = new URL(base);
      u.searchParams.set("hide_gdpr_banner", "1");
      u.searchParams.set("primary_color", "a51ee8");
      src = u.toString();
    } catch {}
    return (
      <div className="scheduler-box">
        <link rel="stylesheet" href="https://assets.calendly.com/assets/external/widget.css" />
        <div className="calendly-inline-widget" data-url={src} style={{ minWidth: "320px", height: "720px" }} />
        <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
        <Fallback href={base} />
      </div>
    );
  }
  return (
    <div className="scheduler-box">
      <iframe src={base} title="Schedule an appointment" width="100%" height="800" style={{ border: 0 }} />
      <Script src="https://embed.acuityscheduling.com/js/embed.js" strategy="lazyOnload" />
      <Fallback href={base} />
    </div>
  );
}
