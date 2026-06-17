import Drop from "../dropdown/dropdown";
import "./header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <a title="Home" href="/">
          <img src="/home.png" alt="Home" />
        </a>
      </div>

      <h1 className="title">User Data Dashboard</h1>

      <div className="menu">
        <Drop />
      </div>
    </header>
  );
}

export default Header;
