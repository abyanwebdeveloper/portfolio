import { useEffect } from 'react';

export default function NotFound() {
  useEffect(() => {
    const judulSebelumnya = document.title;
    document.title = 'Page not found | Abyan';
    return () => {
      document.title = judulSebelumnya;
    };
  }, []);

  return (
    <main className="galat">
      <div className="kode">404</div>
      <h1>Page not found.</h1>
      <p>
        The address you opened doesn&apos;t exist or has been moved. Please
        return to the home page.
      </p>
      <div>
        <a className="btn main" href="/">
          Back to home
        </a>
      </div>
    </main>
  );
}
