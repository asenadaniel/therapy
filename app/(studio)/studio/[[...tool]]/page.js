import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "../../../../sanity/env";

export const dynamic = "force-static";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main style={{ maxWidth: 560, margin: "15vh auto", padding: 24, fontFamily: "system-ui, sans-serif", lineHeight: 1.6 }}>
        <h1>Blog editor not connected yet</h1>
        <p>
          Create a free Sanity project, then add <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> to{" "}
          <code>.env.local</code> and restart the site. The steps are in <code>README.md</code>.
        </p>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
