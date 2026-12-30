// Semua data konten website ada di sini.
// Ubah data di file ini untuk mengganti teks, tautan, keahlian, dan lainnya.

export const site = {
  nama: 'Abyan',
  peran: 'Web Developer',
  email: 'abyanwebdeveloper@gmail.com',
  telepon: '6285854436539',
  teleponTampil: '085854436539',
  github: 'https://github.com/abyanwebdeveloper',

  navigasi: [
    { href: '#tentang', label: 'About' },
    { href: '#keahlian', label: 'Skills' },
    { href: '#layanan', label: 'Services' },
    { href: '#kontak', label: 'Contact' }
  ],

  hero: {
    sambutan: 'Abyan, Web Developer',
    judul: 'Clean, fast, and comfortable websites.',
    deskripsi:
      'I enjoy turning ideas into websites that are clean, fast, and comfortable to use — from the interface all the way to the logic behind it.'
  },

  tentang:
    "To me, a good website is more than just nice to look at. It has to load quickly, be easy to understand, and be easy to maintain. That's why I pay attention to both the front end and the back end from the very start.",

  // Bagian proyek akan tampil otomatis jika daftar ini berisi data.
  // Contoh: { judul, deskripsi, demo, kode }
  proyek: [],

  keahlian: [
    'HTML',
    'CSS',
    'JavaScript',
    'React.js',
    'Vue.js',
    'Node.js',
    'PHP',
    'Laravel',
    'MySQL'
  ],

  layanan: [
    {
      judul: 'User interfaces',
      deskripsi: 'Clean, comfortable pages on both phones and computers.'
    },
    {
      judul: 'Interactive web apps',
      deskripsi: 'Dashboards and forms built with React.js or Vue.js.'
    },
    {
      judul: 'Backend and databases',
      deskripsi: 'APIs, login, and data management with Node.js, Laravel, and MySQL.'
    }
  ],

  proses: [
    { judul: 'Discussion', deskripsi: 'Understanding the goals, users, and needs of the website.' },
    { judul: 'Design', deskripsi: 'Structuring the layout and interface for your approval.' },
    { judul: 'Development', deskripsi: 'Building the interface, logic, and database.' },
    { judul: 'Testing and launch', deskripsi: 'Checking across screen sizes, then deploying.' }
  ],

  kontak: {
    judul: "Have a website idea? Let's bring it to life.",
    catatan: '© 2026 Abyan'
  }
};

export const tautanWA = `https://wa.me/${site.telepon}`;
export const tautanEmail = `mailto:${site.email}`;
