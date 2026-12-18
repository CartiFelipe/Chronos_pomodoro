import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Container } from "@/components/Container";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { Menu } from "@/components/Menu";

/**
 * Layout persistente: Logo, Menu e Footer não são desmontados a cada navegação,
 * só o conteúdo do <Outlet /> muda.
 */
export function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <>
      <header>
        <Container>
          <Logo />
        </Container>
        <Container>
          <Menu />
        </Container>
      </header>

      <main>
        <Outlet />
      </main>

      <Container>
        <Footer />
      </Container>
    </>
  );
}
