import "./globals.css";

export const metadata = {
  title: "Mise — Your AI Kitchen Companion",
  description: "Make something wonderful with what you have.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
