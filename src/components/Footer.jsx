const logo = new URL("../images/logos/logo-no-bg.png", import.meta.url).href;

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <img src={logo} alt="cravio-logo" />
        <p>Copyright © 2026 Cravio (P) Limited All rights reserved.</p>
        <div className="footer-text-container">
          <h4>Terms of Service</h4>
          <h4>Privacy Policy</h4>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
