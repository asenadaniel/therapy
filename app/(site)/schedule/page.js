import PageHero from "@/components/PageHero";
import { site } from "@/lib/content";
import SchedulerEmbed from "@/components/SchedulerEmbed";
export default function Schedule() {
  return (
    <>
      <PageHero
        eyebrow="MAKE TIME FOR YOU"
        title={
          <>
            Schedule your <em>session.</em>
          </>
        }
        text="Experience professional counseling and coaching tailored to your needs. Take the first step toward a better tomorrow."
      />
      <section className="schedule-section section-pad">
        <div className="schedule-copy">
          <span className="eyebrow">YOUR TIME, YOUR NEXT STEP</span>
          <h2>
            Let's find a time that <em>works for you.</em>
          </h2>
          <p>
            Choose a convenient appointment time through the secure scheduling
            page. Session details and availability are managed by the booking
            provider.
          </p>
          <a
            className="button button-dark"
            href={site.booking}
            {...(site.booking.startsWith("http")
              ? { target: "_blank", rel: "noreferrer" }
              : {})}
          >
            Book my session ↗
          </a>
          <small>Booking opens in the external scheduling service.</small>
        </div>
        {/* <div id="book" className="schedule-embed">
          <SchedulerEmbed />
        </div> */}
      </section>
    </>
  );
}
