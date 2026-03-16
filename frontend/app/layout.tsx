import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "blog CRUD App",
  description: "Your Ideas, Your Blogs, Your Platform ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="mx-auto p-6 bg-sky-300 min-h-screen">{children}</main>
      </body>
    </html>
  );
}
