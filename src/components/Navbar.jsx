// components/Navbar.jsx
export default function Navbar({ toggleSidebar }) {
  return (
    <div className="navbar">
      <button 
        className="menu-btn" 
        onClick={toggleSidebar} 
        aria-label="Toggle sidebar"
      >
        ☰
      </button>
      <h1 className="logo">BOI ⭐</h1>
    </div>
  );
}
