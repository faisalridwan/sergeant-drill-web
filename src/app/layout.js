import "./globals.css";

export const metadata = {
  title: "Antigravity AI | Health Analytics",
  description: "Advanced biometric evaluation and health optimization system.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}

