import { Header } from "../components/header";
import './NotfoundPage.css';

export function NotfoundPage() {
  return (
    <>
      <title>404 Page Not Found</title>
      <link rel="icon" type="image/svg+xml" href="home-favicon.png" />

      <Header />

      <div className="not-found">
        Page not found
      </div>
    </>
  );
}