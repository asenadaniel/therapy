import PageHero from "@/components/PageHero";
import { site } from "@/lib/content";
import { Mail, Phone, MapPin } from "lucide-react";
export default function Contact() {
  return (
    <>
      {/* <PageHero
        eyebrow="WE'D LOVE TO HEAR FROM YOU"
        title={
          <>
            Let's start a <em>conversation.</em>
          </>
        }
        text="Have a question about services, workplace wellness, or getting started? Send a note and we'll be in touch."
      /> */}
      <section className="contact-layout section-pad">
        <form
          className="contact-form"
          action={`mailto:${site.email}`}
          method="post"
          encType="text/plain"
        >
          <span className="eyebrow">SEND A MESSAGE</span>
          <h2>
            How can we <em>help?</em>
          </h2>
          <div className="form-row">
            <label>
              Your name
              <input name="name" placeholder="Full name" required />
            </label>
            <label>
              Your email
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </label>
          </div>
          <label>
            Subject
            <input name="subject" placeholder="What is this about?" />
          </label>
          <label>
            Your message
            <textarea
              name="message"
              rows="6"
              placeholder="Tell us a little about what you're looking for..."
              required
            />
          </label>
          <button className="button button-dark" type="submit">
            Send your message ↗
          </button>
          <small className="form-note">
            This form opens your email application. A connected form service can
            be added for direct submissions.
          </small>
        </form>
        <aside className="contact-aside">
          <h3>Get in touch</h3>
          <p>
            We're here to answer your questions and provide more information
            about our services.
          </p>
          <a href={`mailto:${site.email}`}>
            <Mail /> {site.email}
          </a>
          <a href={`tel:${site.phone}`}>
            <Phone /> {site.phone}
          </a>
          <div className="contact-hours">
            <span className="eyebrow">READY WHEN YOU ARE</span>
            <h3>Take the first step.</h3>
            <p>
              Book a consultation to explore the support that feels right for
              you.
            </p>
            <a className="button button-cream" href="/schedule">
              Schedule a session ↗
            </a>
          </div>
        </aside>
      </section>
    </>
  );
}
