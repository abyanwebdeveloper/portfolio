import { site } from '../data.js';

export default function About() {
  return (
    <section id="tentang" className="two">
      <h2>About me</h2>
      <p>{site.tentang}</p>
    </section>
  );
}
