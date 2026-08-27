import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="navbar-title">College Club Portal</h2>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/clubs">Clubs</Link>
        <Link to="/my-clubs">My Clubs</Link>
        <Link to="/activities">Activities</Link>
      </div>
    </nav>
  );
}

export default Navbar;