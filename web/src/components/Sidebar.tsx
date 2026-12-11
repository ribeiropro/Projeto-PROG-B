import "./Sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">O</div>
        <h2>ORBE</h2>
      </div>

      <nav className="sidebar-menu">
        <p className="menu-label">MENU PRINCIPAL</p>

        <div className="menu-item active">
          <span>▦</span>
          <span>Treinos</span>
        </div>

        <div className="menu-item">
          <span>◉</span>
          <span>Hidratação</span>
        </div>
      </nav>

      <div className="sidebar-bottom">
        <div className="menu-item">
          <span>○</span>
          <span>Meu perfil</span>
        </div>
      </div>
    </aside>
  );
}
