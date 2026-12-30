// Semua gaya tampilan website disimpan sebagai string JavaScript
// lalu disuntikkan ke <head> saat aplikasi dijalankan.

export const styles = `
/* Tema gelap permanen */
:root{--bg:#0e1526;--ink:#eef1f8;--mut:#a7b0c6;--line:#293451;--red:#fe0000;color-scheme:dark;box-sizing:border-box;padding:env(safe-area-inset-top,0) 0 env(safe-area-inset-bottom,0)}

*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth;scroll-padding-top:90px}
body{background:var(--bg);color:var(--ink);font:400 1.05rem/1.7 'Plus Jakarta Sans',system-ui,sans-serif}
a{color:inherit;text-decoration:none}
h1{font-size:clamp(2.4rem,6vw,4.3rem);line-height:1.08;font-weight:800;letter-spacing:-.03em}
h2{font-size:2rem;line-height:1.2;margin-bottom:24px;letter-spacing:-.02em}
h3{font-size:1.15rem;line-height:1.4;margin-bottom:8px}

/* Lewati ke konten (hanya tampil saat fokus keyboard) */
.skip{position:absolute;left:12px;top:-60px;z-index:20;background:var(--ink);color:var(--bg);font-weight:600;padding:10px 16px;border-radius:8px}
.skip:focus{top:12px}

/* Navigasi */
.w{max-width:1080px;margin:auto;padding:0 24px}
nav{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;align-items:center;padding-top:20px;padding-bottom:20px;position:sticky;top:env(safe-area-inset-top,0);z-index:5;background:var(--bg);box-shadow:0 0 0 100vmax var(--bg),0 1px 0 100vmax var(--line);clip-path:inset(0 -100vmax -1px)}
nav b{font-size:1.3rem;font-weight:800}
nav b::after{content:'.';color:var(--red)}
nav div{display:flex;flex-wrap:wrap;gap:8px 24px;align-items:center}
nav div a:hover,nav div a[aria-current="true"]{color:var(--red)}
body::before{content:'';position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0);background:var(--bg);z-index:6}

/* Tombol */
.btn{display:inline-block;padding:12px 24px;border:2px solid var(--ink);border-radius:8px;font-weight:600;margin:0 8px 8px 0;transition:transform .15s ease}
.btn.main{background:var(--ink);color:var(--bg)}
.btn:hover{transform:translateY(-2px)}
a:focus-visible{outline:3px solid var(--red);outline-offset:3px}

/* Hero */
.hero{display:grid;grid-template-columns:1.35fr .85fr;gap:48px;align-items:center;min-height:560px;padding-top:56px;padding-bottom:72px}
.hero p{color:var(--mut);margin:24px 0 32px;max-width:34rem}
.role{font-weight:600;font-size:1.15rem;border-left:4px solid var(--red);padding-left:12px;margin-bottom:20px}
.foto{width:100%;max-width:300px;justify-self:center;padding:8px;border:1px solid var(--line);border-radius:20px;background:#131c31;box-shadow:0 24px 60px -32px rgba(0,0,0,.9)}
.foto img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;object-position:center;border-radius:12px}

/* Bagian */
main section,footer{scroll-margin-top:90px}
section{border-top:1px solid var(--line);padding:88px 0}
.two{display:grid;grid-template-columns:1fr 1.6fr;gap:32px}

/* Keahlian */
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}
.s{padding:22px;border:1px solid var(--line);border-top:4px solid var(--red);border-radius:6px}
.s b{display:block;font-size:1.15rem}

/* Layanan */
.cards,.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px}
.card{border:1px solid var(--line);border-radius:12px;padding:28px}
.card p,.steps p{color:var(--mut)}
.card a{color:var(--red);font-weight:600}

/* Cara bekerja */
.steps{list-style-position:inside;padding:0}
.steps li{border-top:2px solid var(--ink);padding-top:16px;font-weight:800}
.steps h3{margin-top:8px}
.steps p{font-weight:400}

/* Footer / kontak */
footer{background:#14203a;color:#fff;padding:56px 0}
footer .btn{border-color:#fff;margin-top:24px}
footer .btn.main{background:#fff;color:#14203a}
footer small{display:block;margin-top:48px;opacity:.7}

/* Halaman 404 */
.galat{min-height:70vh;display:grid;place-content:center;text-align:center;gap:8px;padding:48px 24px}
.galat .kode{font-size:clamp(4rem,14vw,8rem);font-weight:800;line-height:1;letter-spacing:-.04em;color:var(--red)}
.galat p{color:var(--mut);max-width:32rem;margin:8px auto 24px}

/* Responsif */
@media(max-width:760px){
  .hero{grid-template-columns:1fr;min-height:0}
  .hero .foto{max-width:260px;margin:auto}
  .two{grid-template-columns:1fr}
  nav div{gap:8px 16px;font-size:.95rem}
}

@media(prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .btn{transition:none}
  .btn:hover{transform:none}
}
`;

export function injectStyles() {
  if (document.getElementById('app-style')) return;
  const tag = document.createElement('style');
  tag.id = 'app-style';
  tag.textContent = styles;
  document.head.appendChild(tag);
}
