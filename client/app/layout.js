import "./globals.css";

export const metadata = {
  title: "protectAsset",
  description: "Simple digital sports media protection tracker"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="min-h-screen">
          <div className="mx-auto max-w-5xl px-4 py-8">{children}</div>
        </main>
      </body>
    </html>
  );
}
