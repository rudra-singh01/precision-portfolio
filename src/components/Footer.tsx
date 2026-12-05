import { ArrowUpRight } from 'lucide-react';

export const Footer = () => (
  <footer className="site-footer">
    <div className="section-wrap footer-inner">
      <a className="footer-mark" href="#hero">R<span>.</span>S</a>
      <p>Thoughtful research. Clear analysis. Better decisions.</p>
      <a className="back-top" href="#hero">BACK TO TOP <ArrowUpRight size={13} /></a>
      <span className="copyright">© {new Date().getFullYear()} Rudra Singh</span>
    </div>
  </footer>
);
