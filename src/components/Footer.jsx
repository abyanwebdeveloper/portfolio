import { site, tautanWA, tautanEmail } from '../data.js';

const githubTampil = site.github.replace(/^https?:\/\/(www\.)?/, '');

export default function Footer() {
  return (
    <footer id="kontak">
      <div className="w">
        <h2>{site.kontak.judul}</h2>
        <p>
          Email: <a href={tautanEmail}>{site.email}</a>
          <br />
          WhatsApp:{' '}
          <a href={tautanWA} target="_blank" rel="noopener">
            {site.teleponTampil}
          </a>
          <br />
          GitHub:{' '}
          <a href={site.github} target="_blank" rel="noopener">
            {githubTampil}
          </a>
        </p>
        <a className="btn main" href={tautanWA} target="_blank" rel="noopener">
          Chat on WhatsApp
        </a>
        <a className="btn" href={tautanEmail}>
          Send email
        </a>
        <a className="btn" href="#">
          Back to top
        </a>
        <small>{site.kontak.catatan}</small>
      </div>
    </footer>
  );
}
