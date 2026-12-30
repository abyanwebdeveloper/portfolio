import { site } from '../data.js';

export default function Hero() {
  return (
    <header className="w hero">
      <div>
        <div className="role">{site.hero.sambutan}</div>
        <h1>{site.hero.judul}</h1>
        <p>{site.hero.deskripsi}</p>
        <a className="btn main" href="#kontak">Get in touch</a>
        <a className="btn" href="#keahlian">View skills</a>
      </div>
      <div className="foto">
        <img
          src="/assets/foto.jpg"
          alt={`Photo of ${site.nama}`}
          width="640"
          height="640"
          decoding="async"
          fetchPriority="high"
        />
      </div>
    </header>
  );
}
