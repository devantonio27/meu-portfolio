import { useCallback, useState } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import "@fontsource/space-grotesk/300.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/geist-mono/400.css";
import "@fontsource/geist-mono/500.css";
import "./index.css";
import { LenisProvider } from "~/hooks/useLenis";
import { Curtain } from "~/components/layout/Curtain";
import { Dock } from "~/components/layout/Dock";
import { Footer } from "~/components/layout/Footer";
import { FullscreenMenu } from "~/components/layout/FullscreenMenu";
import { Header } from "~/components/layout/Header";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  return (
    <LenisProvider>
      <Header menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((o) => !o)} dark={menuOpen} />
      <FullscreenMenu open={menuOpen} onClose={closeMenu} />
      <main>
        <Outlet />
      </main>
      <Footer />
      {!menuOpen && <Dock />}
      <Curtain />
    </LenisProvider>
  );
}
