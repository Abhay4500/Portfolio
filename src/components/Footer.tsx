
import { Link, Mail, Globe } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-logo">
          &lt;Abhay /&gt;
        </div>
        
        <div className="social-links">
          <a href="#" aria-label="GitHub">
            <Link size={20} />
          </a>
          <a href="#" aria-label="LinkedIn">
            <Mail size={20} />
          </a>
          <a href="#" aria-label="Twitter">
            <Globe size={20} />
          </a>
        </div>
        
        <div className="footer-copyright">
          &copy; {new Date().getFullYear()} Abhay. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
