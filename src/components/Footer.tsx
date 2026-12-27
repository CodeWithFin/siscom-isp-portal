import Link from "next/link";
import { LegalLink } from "@/components/site/LegalLink";
import { FOOTER } from "@/lib/site-content";

export function Footer() {
  return (
    <div className="isp" style={{ display: "contents" }}>
      <footer>
        <div className="wrap">
          <div className="fcols">
            <div>
              <Link className="brand" href="/">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/growth/siscom-logo.png" alt="SISCOM" width={132} height={24} />
              </Link>
              <p style={{ marginTop: 12 }}>
                {FOOTER.company}
                <br />
                {FOOTER.address}
              </p>
            </div>
            {FOOTER.columns.map((col) => (
              <div key={col.title}>
                <h4>{col.title}</h4>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="legal">
            <span style={{ maxWidth: "80ch" }}>{FOOTER.disclaimer}</span>
            <span>
              <LegalLink doc="privacy">{FOOTER.privacy}</LegalLink> ·{" "}
              <LegalLink doc="terms">{FOOTER.terms}</LegalLink> · © {new Date().getFullYear()} SISCOM
              Technology Limited
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
