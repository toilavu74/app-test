import { Link } from "react-router-dom";
const Header = () => {
  return (
    <>
      <div className="header">
        <div className="menu">
          <ul>
            <li>
              <Link to="/register">Register</Link>
            </li>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/blog/list">Blog</Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};
export default Header;
