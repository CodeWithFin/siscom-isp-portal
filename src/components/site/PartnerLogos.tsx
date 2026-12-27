/* eslint-disable @next/next/no-img-element */

type Logo = { name: string; img?: string; square?: boolean; sub?: string };

const LOGOS: Logo[] = [
  { name: "PAIX", img: "logo-paix.png" },
  { name: "iXAfrica DataCentre", img: "logos/ix-africa.png" },
  { name: "Nxtra by Airtel Africa", img: "logos/nxtra.png" },
  { name: "AFRINIC", img: "logos/afrinic.png" },
  { name: "Workonline Communications", img: "logos/workonline.png" },
  { name: "Angani", img: "logos/angani.png", square: true },
  { name: "Zoho", img: "logos/zoho.png" },
  { name: "Kenya Power", img: "logos/kenya-power.png", square: true },
  { name: "Safaricom" },
  { name: "The Co-operative University", sub: "of Kenya" },
  { name: "Earlybird", img: "logos/earlybird.png" },
  { name: "Mkash" },
  { name: "SISCOM", img: "siscom-logo.png" },
];

export function PartnerLogos() {
  return (
    <section id="partners">
      <div className="wrap">
        <h2>Building with partners across the stack</h2>
        <div className="logos">
          {LOGOS.map((l) => (
            <div className="logo" title={l.name} key={l.name}>
              {l.img ? (
                <img
                  src={`/growth/${l.img}`}
                  alt={l.name}
                  className={l.square ? "sq" : undefined}
                  loading="lazy"
                />
              ) : (
                <b>
                  {l.name}
                  {l.sub ? <small>{l.sub}</small> : null}
                </b>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
