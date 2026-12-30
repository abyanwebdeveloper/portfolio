import { site } from '../data.js';

export default function Skills() {
  return (
    <section id="keahlian">
      <h2>Skills</h2>
      <div className="grid">
        {site.keahlian.map((nama) => (
          <div className="s" key={nama}>
            <b>{nama}</b>
          </div>
        ))}
      </div>
    </section>
  );
}
