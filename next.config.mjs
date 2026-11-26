/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Alte URLs der bisherigen Website weiterleiten (SEO, bestehende Links)
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/versicherung.html', destination: '/versicherungen', permanent: true },
      { source: '/finanzierung.html', destination: '/finanzierung', permanent: true },
      { source: '/contact.html', destination: '/kontakt', permanent: true },
      { source: '/aboutme.html', destination: '/ueber-mich', permanent: true },
      { source: '/impressum.html', destination: '/impressum', permanent: true },
      { source: '/blog-1.html', destination: '/ratgeber/zahnzusatzversicherung-einzelprodukt', permanent: true },
      { source: '/blog-link-:n.html', destination: '/ratgeber', permanent: true },
    ];
  },
};

export default nextConfig;
