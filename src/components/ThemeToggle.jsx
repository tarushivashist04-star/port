function ThemeToggle({ theme, accent, onThemeToggle, onAccentToggle }) {
  return (
    <div className="toggles" aria-label="Theme and accent controls">
      <button type="button" className="ghost-btn" onClick={onThemeToggle}>
        {theme === 'parchment' ? 'Night Mode' : 'Parchment Mode'}
      </button>
      <button type="button" className="ghost-btn" onClick={onAccentToggle}>
        Accent: {accent === 'gold' ? 'Emerald' : 'Gold'}
      </button>
    </div>
  );
}

export default ThemeToggle;
