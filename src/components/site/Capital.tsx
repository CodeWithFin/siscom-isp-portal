import Link from "next/link";

export function Capital() {
  return (
    <section id="capital">
      <div className="wrap">
        <div className="capcard">
          <div>
            <div className="eyebrow">Capital · through our partner Mkash</div>
            <h2>Need working capital? Apply through Mkash.</h2>
            <p>KES 100,000 to KES 10,000,000, assessed on six months of M-Pesa statements.</p>
            <div className="acts">
              <Link className="btn primary" href="/mkash">
                Continue to Mkash
              </Link>
            </div>
            <p className="fine">SISCOM does not lend. Disclosures and terms are on the next page.</p>
          </div>
          <ol className="capsteps" aria-label="How capital is unlocked">
            <li>
              <span className="n">1</span>
              <div>
                <b>Upload M-Pesa statements</b>
                <div className="viz stmt" aria-hidden="true">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
              </div>
            </li>
            <li>
              <span className="n">2</span>
              <div>
                <b>Get your score</b>
                <div className="viz score" aria-hidden="true">
                  <svg viewBox="0 0 120 64">
                    <path
                      d="M10 60a50 50 0 0 1 100 0"
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity=".18"
                      strokeWidth="10"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10 60a50 50 0 0 1 86-35"
                      fill="none"
                      stroke="#5ee6ff"
                      strokeWidth="10"
                      strokeLinecap="round"
                    />
                  </svg>
                  <em>Band A</em>
                </div>
              </div>
            </li>
            <li>
              <span className="n">3</span>
              <div>
                <b>Mkash funds you</b>
                <div className="viz unlock" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="4" y="11" width="16" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 7.5-2" />
                  </svg>
                  <em>KES 100K–10M</em>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
