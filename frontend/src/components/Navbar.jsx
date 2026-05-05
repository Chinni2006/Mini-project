import { translations, languages } from '../i18n/translations';

function Navbar({ user, onLogout, language, setLanguage }) {
  const t = translations[language];

  return (
    <nav className="navbar">
      <h1>🏥 {t.appTitle}</h1>
      <div className="navbar-right">
        <select 
          value={language} 
          onChange={(e) => setLanguage(e.target.value)}
          className="language-dropdown-nav"
        >
          {languages.map(lang => (
            <option key={lang.code} value={lang.code}>
              {lang.flag} {lang.name}
            </option>
          ))}
        </select>
        <div className="user-info">
          <strong>{user.name}</strong> ({user.role})
        </div>
        <button className="btn-logout" onClick={onLogout}>
          {t.logout}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
