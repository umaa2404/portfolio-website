export default function Footer() {
  return (
    <footer className="site-footer">
      <div><a className="brand" href="#home">umaa<span>.</span></a><p>Designed & built by Umamani Singh.</p></div>
      <span>© {new Date().getFullYear()} · All rights reserved.</span>
    </footer>
  );
}
