import Link from "next/link";
const audience = [
  [
    "Business Owners & Entrepreneurs:",
    "Overcome challenges, scale your business, and maximize profitability.",
  ],
  [
    "Executives & Managers:",
    "Enhance leadership abilities, improve team performance, and drive organizational success.",
  ],
  [
    "High-Potential Employees:",
    "Accelerate career growth, develop essential skills, and unlock your full potential.",
  ],
];
const approach = [
  [
    "Clarify Your Vision:",
    "Define your goals, values, and aspirations for your business.",
  ],
  [
    "Develop Strategic Plans:",
    "Create actionable plans to achieve your objectives and overcome obstacles.",
  ],
  [
    "Enhance Leadership Skills:",
    "Strengthen your communication, decision-making, and team-building capabilities.",
  ],
  [
    "Optimize Performance:",
    "Improve your productivity, time management, and overall effectiveness.",
  ],
  [
    "Build Resilience:",
    "Develop the mental fortitude to navigate challenges and setbacks.",
  ],
];
const benefits = [
  "Increased revenue and profitability",
  "Improved leadership and management skills",
  "Enhanced team performance and collaboration",
  "Greater confidence and resilience",
  "Accelerated career growth and success",
];
const services = [
  "Emotional intelligence training",
  "Diversity, equity, and inclusion (DEI) consulting",
  "Cultural competency workshops",
  "Bias awareness training",
  "Inclusive leadership development",
  "DEI policy development",
  "Emotional intelligence in leadership coaching",
  "Creating inclusive workplace environments",
];
export const metadata = {
  title: "Organizational Wellness Consulting | The Healing Experience",
};
export default function BusinessCoaching() {
  return (
    <>
      <section
        className="dei-hero"
        style={{ "--hero-img": "url(/images/consulting-hero.jpg)" }}
      >
        <h1>Organizational Wellness Consulting</h1>
        <p>
          Empower your leadership and drive business success through expert
          guidance. Enhance your decision-making, strategy, and team
          performance.
        </p>
        <Link className="dei-hero-btn" href="/contact-us">
          Get a Free Consultation! <span aria-hidden="true">➜</span>
        </Link>
      </section>
      <article className="dei-body">
        <p>
          Are you a business leader, entrepreneur, or executive seeking to reach
          new heights in your professional journey? Our business coaching
          program is tailored to empower you with the skills, strategies, and
          insights needed to achieve exceptional results.
        </p>
        <h2>Who Can Benefit Organizational Wellness Consulting?</h2>
        <p>This is ideal for:</p>
        <ul>
          {audience.map(([t, d]) => (
            <li key={t}>
              <strong>{t}</strong> {d}
            </li>
          ))}
        </ul>
        <h2>Our Approach</h2>
        <p>
          Our approach is grounded in a collaborative partnership. We work
          closely with you to:
        </p>
        <ul>
          {approach.map(([t, d]) => (
            <li key={t}>
              <strong>{t}</strong> {d}
            </li>
          ))}
        </ul>
        <h2>The Benefits of Our Consulting</h2>
        <p>Investing in business coaching can lead to:</p>
        <ul>
          {benefits.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <p>Some of the services we provide are:</p>
        <ul>
          {services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <h2>Take the Next Step</h2>
        <p>
          Ready to take your business and leadership to the next level? Contact
          us today to schedule a complimentary consultation and discover how our
          business coaching program can transform your career and organization.
        </p>
      </article>
    </>
  );
}
