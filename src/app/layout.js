import "./globals.css";

export const metadata = {
  title: "Qreatip Body AI | Health Analytics",
  description: "Advanced biometric health and performance dashboard powered by Qreatip Body AI.",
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

