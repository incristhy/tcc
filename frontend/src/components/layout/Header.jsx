import "./FooterandHeader.css"
function Header() {
  return (
    <header className="main-header">
      <div className="logo-container">
        <div className="logo-icon">i</div>
        <div>
          <h2 className="logo-title">Consciência Digital</h2>
          <span className="logo-subtitle">Recurso Educacional Digital</span>
        </div>
      </div>
      <div className="header-badge">
         <span className="badge-dot">●</span> Conteúdo Educativo
      </div>
    </header>
  );
}

export default Header;