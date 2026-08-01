const logo = new URL("../images/logos/logo-white-no-bg.png", import.meta.url).href;

const Header = () => {
  return (
    <div className="header-container">
      <div className="logo-container">
        <img src={logo} alt="cravio-logo" />
      </div>
      <div className="nav-items-container">
        <ul className="nav-items">
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
        <button className="sign-in-btn">Sign In</button>
      </div>
    </div>
  );
};

export default Header;
