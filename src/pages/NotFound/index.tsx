import { Link } from "react-router";
import { Container } from "@/components/Container";
import { GenericHtml } from "@/components/GenericHtml";
import { Heading } from "@/components/Heading";

export function NotFound() {
  return (
    <Container>
      <GenericHtml>
        <Heading>404 - Página não encontrada 🚀</Heading>
        <p>
          Opa! Parece que a página que você está tentando acessar não existe. Talvez ela tenha tirado férias, resolvido
          explorar o universo ou se perdido em algum lugar entre dois buracos negros. 🌌
        </p>
        <p>
          Mas calma, você não está perdido no espaço (ainda). Dá pra voltar em segurança para a{" "}
          <Link to="/">página principal</Link> ou <Link to="/history">para o histórico</Link>.
        </p>
      </GenericHtml>
    </Container>
  );
}
