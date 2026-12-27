import { ReqButton } from "@/components/site/ReqButton";
import { EVENTS_2027 } from "@/lib/site-content";

export function EventsSection({ standalone = false }: { standalone?: boolean }) {
  const [, , , next] = EVENTS_2027.items;

  return (
    <section className="block" id="eventsec" style={{ paddingTop: standalone ? undefined : 0 }}>
      <div className="wrap">
        <div className="head">
          <div>
            <div className="eyebrow">Events</div>
            <h2>ISP meetups 2027</h2>
          </div>
          <p>First up: PAIX Data Centres, 26 January.</p>
        </div>
        <div id="events" aria-label="ISP meetups calendar, 2027">
          {EVENTS_2027.items.slice(0, 3).map((e) => (
            <article className={`ev${e.on ? " on" : ""}`} key={e.m}>
              <div className="mo">{e.m} 2027</div>
              <h3>SISCOM ISP meetup</h3>
              <div className="pl">{e.place}</div>
              <div className="wh">{e.when}</div>
              <div className="st">{e.status}</div>
              <ReqButton
                kind="event"
                preset={`${e.m} 2027: ${e.place}`}
                className={`btn${e.on ? " primary" : ""}`}
              >
                {e.on ? "Reserve a seat" : "Get notified"}
              </ReqButton>
            </article>
          ))}
          <article className="ev">
            <div className="mo">Apr–Dec</div>
            <h3>Every month</h3>
            <div className="pl">Venues to be announced</div>
            <div className="wh">Across Kenya</div>
            <div className="st">Coming soon</div>
            <ReqButton kind="event" preset={`${next.m} 2027: ${next.place}`}>
              Get notified
            </ReqButton>
          </article>
        </div>
      </div>
    </section>
  );
}
