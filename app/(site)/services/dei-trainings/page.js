// import PageHero from "@/components/PageHero";
// import SectionHeading from "@/components/SectionHeading";
// import BookingCTA from "@/components/BookingCTA";
// const topics = [
//   "Unconscious bias",
//   "Microaggressions",
//   "Inclusive leadership",
//   "Building diverse teams",
//   "Creating equitable systems",
// ];
// export default function DEI() {
//   return (
//     <>
//       <PageHero
//         eyebrow="LEARNING & CULTURE"
//         title={
//           <>
//             DEI <em>trainings.</em>
//           </>
//         }
//         text="Cultivate a diverse, equitable, and inclusive workplace culture through transformative training and practical workshops."
//       />
//       <section className="section-pad split-content">
//         <div>
//           <span className="eyebrow">BELONGING AT WORK</span>
//           <h2>
//             Make inclusion part of <em>how you work.</em>
//           </h2>
//           <p>
//             Our diversity, equity, and inclusion training programs equip teams
//             with the knowledge and skills to build a more inclusive and
//             equitable environment where everyone feels valued, respected, and
//             empowered.
//           </p>
//           <p>
//             Programs can be tailored to your organization's needs, culture, and
//             goals.
//           </p>
//         </div>
//         <div className="soft-panel">
//           <h3>Training topics</h3>
//           <ul className="check-list">
//             {topics.map((t) => (
//               <li key={t}>{t}</li>
//             ))}
//           </ul>
//         </div>
//       </section>
//       <section className="section-pad">
//         <SectionHeading
//           eyebrow="OUR APPROACH"
//           title="Interactive, engaging, and practical."
//           text="Learning experiences can include workshops, guided discussions, real-world case studies, role-playing, simulations, and self-reflection exercises."
//         />
//       </section>
//       <BookingCTA />
//     </>
//   );
// }
import Link from "next/link";
const reasons = [
  [
    "Attract and retain top talent:",
    "A diverse workforce is a magnet for top talent who seek inclusive environments.",
  ],
  [
    "Boost employee morale and engagement:",
    "When employees feel valued and included, they're more motivated and productive.",
  ],
  [
    "Enhance creativity and innovation:",
    "Diverse perspectives lead to better problem-solving and innovative solutions.",
  ],
  [
    "Improve decision-making:",
    "Inclusive teams make better decisions by considering a wider range of viewpoints.",
  ],
  [
    "Strengthen your brand reputation:",
    "DEI initiatives demonstrate your commitment to social responsibility.",
  ],
];
const topics = [
  "Unconscious Bias",
  "Microaggressions",
  "Inclusive Leadership",
  "Building Diverse Teams",
  "Creating Equitable Systems",
];
const methods = [
  "Interactive workshops and discussions",
  "Case studies and real-world scenarios",
  "Role-playing and simulations",
  "Self-reflection exercises",
];
export const metadata = { title: "DEI Trainings | The Healing Experience" };
export default function DEI() {
  return (
    <>
      <section className="dei-hero">
        <h1>DEI Trainings</h1>
        <p>
          Cultivate a diverse, equitable, and inclusive workplace culture
          through transformative DEI training workshops. Foster belonging and
          unlock the power of diversity.
        </p>
        <Link className="dei-hero-btn" href="/contact-us">
          Get a Free Quote! <span aria-hidden="true">➜</span>
        </Link>
      </section>
      <article className="dei-body">
        <p>
          Is your organization committed to fostering a workplace where everyone
          feels valued, respected, and empowered to contribute their best? Our
          Diversity, Equity, and Inclusion (DEI) training programs are designed
          to equip your team with the knowledge and skills to build a more
          inclusive and equitable environment.
        </p>
        <h2>Why DEI Training Matters</h2>
        <p>
          A diverse and inclusive workplace is not just a moral imperative; it's
          a business advantage. Research shows that diverse teams are more
          innovative, productive, and profitable. Our DEI training programs can
          help your organization:
        </p>
        <ul>
          {reasons.map(([t, d]) => (
            <li key={t}>
              <strong>{t}</strong> {d}
            </li>
          ))}
        </ul>
        <h2>Our DEI Training Programs</h2>
        <p>
          We offer a variety of customizable DEI training programs to meet the
          specific needs of your organization. Our workshops cover topics such
          as:
        </p>
        <ul>
          {topics.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <h2>Our Approach</h2>
        <p>
          Our DEI training approach is interactive, engaging, and
          results-oriented. We use a variety of methods, including:
        </p>
        <ul>
          {methods.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <h2>Take the Next Step</h2>
        <p>
          Ready to create a more diverse, equitable, and inclusive workplace?
          Contact us today to learn more about our DEI training programs and how
          we can help your organization thrive.
        </p>
      </article>
    </>
  );
}
