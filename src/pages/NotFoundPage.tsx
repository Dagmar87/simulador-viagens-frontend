import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="panel empty-state">
      <p className="eyebrow">ERRO 404</p>
      <h1>Página não encontrada</h1>
      <p>O endereço acessado não corresponde a uma página do simulador.</p>
      <Link className="button button-primary" to="/">
        Voltar ao início
      </Link>
    </section>
  );
}