export function Faq() {
  return (
    <section className="block" id="faq">
      <div className="wrap faqgrid">
        <div>
          <div className="eyebrow">FAQ</div>
          <h2 style={{ marginTop: 8 }}>Quick answers.</h2>
        </div>
        <div>
          <details className="q" open>
            <summary>Lease or lease to own?</summary>
            <p>
              Lease: use it and pay monthly. Lease to own: it&apos;s yours at the end. Both run 12–36 months.
            </p>
          </details>
          <details className="q">
            <summary>What does ISPHub cost?</summary>
            <p>Up to 3 months free, then KES 10 per PPPoE sub a month and a fixed 5% of hotspot revenue.</p>
          </details>
          <details className="q">
            <summary>Does SISCOM lend?</summary>
            <p>
              No. Working capital is applied for and processed through Mkash, a regulated digital credit
              provider.
            </p>
          </details>
          <details className="q">
            <summary>No CA licence yet?</summary>
            <p>We&apos;ll help you get the right one before you deploy.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
