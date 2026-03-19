import { pageLinks, socialLinks } from "../data";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-center">
        {/* --- Top Tier: Logo and Links --- */}
        <div className="footer-top">
          <h2 className="footer-logo">
            W<span>Q</span>T
          </h2>

          <ul className="footer-links">
            {pageLinks.map((link) => {
              return (
                <li key={link.id}>
                  <a href={link.href} className="footer-link" rel="noreferrer">
                    {link.text}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* --- Bottom Tier: Copyright and Socials --- */}
        <div className="footer-bottom">
          <p className="copyright">
            copyright &copy; WQT travel tours company
            <span id="date"> {new Date().getFullYear()}</span> all rights
            reserved
          </p>

          <ul className="footer-icons">
            {socialLinks.map((link) => {
              const { id, href, icon } = link;
              return (
                <li key={id}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-icon"
                  >
                    <i className={icon}></i>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
