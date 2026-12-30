import { site } from '../data.js';

export default function Process() {
  return (
    <section id="proses">
      <h2>How I work</h2>
      <ol className="steps">
        {site.proses.map((langkah) => (
          <li key={langkah.judul}>
            <h3>{langkah.judul}</h3>
            <p>{langkah.deskripsi}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
