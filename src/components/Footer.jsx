import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";

const columns = [
  {
    title: "Platform",
    links: [
      ["Platform Overview", "/platform"],
      ["Company Intelligence System", "/platform/company-intelligence-system"],
      ["Pricing", "/pricing"],
    ],
  },
  {
    title: "Solutions",
    links: [
      ["Scale Proven Practices", "/solutions/scale-proven-practices"],
      ["Ramp New Hires Faster", "/solutions/ramp-new-hires-faster"],
      ["Maximize Launch Impact", "/solutions/maximize-launch-impact"],
      ["Sharpen Customer Conversations", "/solutions/sharpen-customer-conversations"],
      ["Free Up Selling Time", "/solutions/free-up-selling-time"],
      ["Expand Commercial Capacity", "/solutions/expand-commercial-capacity"],
    ],
  },
  {
    title: "Services",
    links: [
      ["Platform Services", "/services#platform-services"],
      ["AI Enablement Partner Services", "/services#ai-enablement-partner"],
      ["Commercialization Support", "/services#commercialization-support"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Resources", "/resources"],
      ["Contact", "/contact"],
      ["Support", "/support"],
    ],
  },
];

export default function Footer() {
  return (
    <footer>
      <Container>
        <div className="footer-grid">
          <div>
            <Link className="footer-brand" href="/" aria-label="Conversia AI home">
              <Image
                className="footer-logo"
                src="/conversia-logo.png"
                width={266}
                height={64}
                alt=""
              />
            </Link>
            <p className="footer-location mt-3">Lexington, Massachusetts</p>
          </div>
          {columns.map(({ title, links }) => (
            <nav className="footer-column" aria-label={title} key={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(([label, href]) => (
                  <li key={href}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-legal">
          <span>© 2026 Conversia AI</span>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </Container>
    </footer>
  );
}
