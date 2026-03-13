import { Header } from "../components/Header";
import './ErrorPage.css';

export function ErrorPage({ cart }) {
  return (
    <>
      <Header cart={cart} />
      <p className="error-container">
        Page not found
      </p>
    </>
  );
}