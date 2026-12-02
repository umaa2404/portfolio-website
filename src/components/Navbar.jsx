import { useState } from "react";
import { Menu, X, Download } from "lucide-react";

const navItems = ["About", "Skills", "Experience", "Projects", "Certificates", "Contact"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="site-nav">
      <div className="nav-inner">
        <div className="desktop-nav">
          {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
        </div>
        <a className="nav-resume" href="/resume.pdf" download><Download size={15} /> Resume</a>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
      {menuOpen && <div className="mobile-nav">{navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}<a href="/resume.pdf" download onClick={() => setMenuOpen(false)}>Download resume</a></div>}
    </nav>
  );
}
