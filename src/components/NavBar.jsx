import ThemeToggle from './ThemeToggle';

const links = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' }
];

function NavBar({ theme, accent, onThemeToggle, onAccentToggle }) {
  return (
    <header className="site-header">
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#home">
          Arcane Portfolio
        </a>
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`}>{link.label}</a>
            </li>
          ))}
        </ul>
        <ThemeToggle
          theme={theme}
          accent={accent}
          onThemeToggle={onThemeToggle}
          onAccentToggle={onAccentToggle}
        />
      </nav>
    </header>
  );
}

export default NavBar;
