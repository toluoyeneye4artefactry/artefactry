import "./globals.css";

export const metadata = {
  title: "The Artefact Registry",
  description: "Premium business templates",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
