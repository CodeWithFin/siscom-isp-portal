import { ReqButton } from "@/components/site/ReqButton";

export function ContactBand() {
  return (
    <section className="block" id="contact">
      <div className="wrap">
        <div className="ctaband">
          <div>
            <h2>Ready to grow your network?</h2>
          </div>
          <div className="acts">
            <ReqButton kind="call" className="btn primary">
              Request a call
            </ReqButton>
            <ReqButton kind="demo">Get an ISPHub demo</ReqButton>
          </div>
        </div>
      </div>
    </section>
  );
}
