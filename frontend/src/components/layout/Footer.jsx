// import { Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand-col">
          <div className="footer-brand">
            <div className="brand-icon small">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <div>
              <span className="footer-brand-name">VoteChain</span>
              <span className="footer-brand-sub">Secure Blockchain Voting</span>
            </div>
          </div>
          <p className="footer-desc">
            Revolutionizing democracy through blockchain technology. Secure, transparent, and verifiable elections for the digital age.
          </p>
        </div>

        <div className="footer-links-col">
          <h4>Platform</h4>
          <ul>
            <li><a href="#">How It Works</a></li>
            <li><a href="#">Security</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">System Status</a></li>
            <li><a href="#">Academic Use</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2024 VoteChain. Academic demonstration only.</span>
        <div className="footer-socials">
          {/* <a href="#"><Twitter size={16} /></a>
          <a href="#"><Linkedin size={16} /></a> */}
        </div>
      </div>
    </footer>
  );
}
