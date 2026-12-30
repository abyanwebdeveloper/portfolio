import { site } from '../data.js';

export default function Services() {
  return (
    <section id="layanan">
      <h2>What I can do for you</h2>
      <div className="cards">
        {site.layanan.map((layanan) => (
          <div className="card" key={layanan.judul}>
            <h3>{layanan.judul}</h3>
            <p>{layanan.deskripsi}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
