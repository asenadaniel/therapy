// The editor has its own bare layout (no site header, footer or Tailwind styles),
// so it cannot clash with the website's design.
export const metadata = {
  title: "Blog editor",
  robots: { index: false, follow: false },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function StudioRootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
