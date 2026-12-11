import { Container } from "./components/Container";
import { CountDown } from "./components/CountDown";
import { Footer } from "./components/Footer";
import Form from "./components/Form";
import { Logo } from "./components/Logo";
import { Menu } from "./components/Menu";
import "./styles/global.css";
import "./styles/theme.css";

export function App() {
  return (
    <>
      <Container>
        <Logo />
      </Container>
      <Container>
        <Menu />
      </Container>
      <Container>
        <CountDown />
      </Container>
      <Container>
        <Form />
      </Container>
      <Container>
        <Footer />
      </Container>
    </>
  );
}
