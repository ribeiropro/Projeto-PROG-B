import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";
import { DoorOpen, LogOut } from "lucide-react";

export default function Sidebar() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img
          src="/orbe-logo.jpeg"
          alt="Logo ORBE"
          className="sidebar-logo-image"
        />
        <h2>ORBE</h2>
      </div>

      <nav className="sidebar-menu">
        <p className="menu-label">MENU PRINCIPAL</p>

        <NavLink
          to="/workouts"
          className={({ isActive }) =>
            `menu-item ${isActive ? "active" : ""}`
          }
        >
          <span>▦</span>
          <span>Treinos</span>
        </NavLink>

        <NavLink
          to="/hydration"
          className={({ isActive }) =>
            `menu-item ${isActive ? "active" : ""}`
          }
        >
          <span>◉</span>
          <span>Hidratação</span>
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-bottom-actions">
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
          >
            <span>○</span>
            <span>Meu Perfil</span>
          </NavLink>

          <button
            className="logout-button"
            onClick={handleLogout}
            title="Desconectar"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </aside>
  );
}