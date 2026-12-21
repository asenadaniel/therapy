// import PageHero from "@/components/PageHero"; import SectionHeading from "@/components/SectionHeading"; import BookingCTA from "@/components/BookingCTA"; import {site} from "@/lib/content";
// const topics=["Leadership development","Communication skills","Project management","Digital marketing","Financial literacy","Mindfulness & wellbeing"];
// export default function Courses(){return <><PageHero eyebrow="LEARN AT YOUR OWN PACE" title={<>Online courses & <em>webinars.</em></>} text="Expand your knowledge and skills with flexible learning opportunities for personal and professional development."/><section className="section-pad"><SectionHeading eyebrow="KEEP GROWING" title="Learning that fits your life" text="Explore expert-led instruction, practical topics, flexible learning, and interactive resources designed to help you move forward."/><div className="course-grid">{topics.map((t,i)=><article key={t}><span>0{i+1}</span><h3>{t}</h3><p>Build knowledge and practical skills to support your personal and professional growth.</p></article>)}</div></section><section className="text-feature section-pad"><span className="eyebrow">LEARN, CONNECT & SHARE</span><h2>Find your people in a <em>supportive community.</em></h2><p>Connect with others who are learning, reflecting, and growing through life's transitions.</p><a className="button button-dark" href={site.skool} target="_blank" rel="noreferrer">Explore the community ↗</a></section><BookingCTA/></>}
import Link from "next/link";
const why = [
  [
    "Expert-Led Instruction:",
    "Learn from experienced professionals and industry leaders.",
  ],
  [
    "Diverse Topics:",
    "Explore a wide range of subjects, from personal development to professional skills.",
  ],
  ["Flexible Learning:", "Learn at your own pace, anytime, anywhere."],
  [
    "Interactive Content:",
    "Engage with videos, quizzes, and interactive exercises to enhance your learning experience.",
  ],
  [
    "Affordable Pricing:",
    "Gain valuable knowledge and skills without breaking the bank.",
  ],
];
const courses = [
  "Leadership Development",
  "Communication Skills",
  "Project Management",
  "Digital Marketing",
  "Financial Literacy",
  "Mindfulness & Well-being",
];
const who = [
  ["Individuals:", "Seeking personal growth and development."],
  [
    "Professionals:",
    "Looking to enhance their skills and advance their careers.",
  ],
  [
    "Businesses:",
    "Wanting to upskill their employees and improve their overall performance.",
  ],
  [
    "Students:",
    "Supplementing their education with additional learning opportunities.",
  ],
];
export const metadata = { title: "Online Courses | The Healing Experience" };
export default function OnlineCourses() {
  return (
    <>
      <section
        className="dei-hero"
        style={{ "--hero-img": "url(/images/courses-hero.jpg)" }}
      >
        <h1>Online Courses</h1>
        <p>
          Expand your knowledge and skills with flexible, self-paced online
          courses. Explore a wide range of topics for personal and professional
          development.
        </p>
        <Link className="dei-hero-btn" href="/contact-us">
          Get a Free Quote! <span aria-hidden="true">➜</span>
        </Link>
      </section>
      <article className="dei-body">
        <p>
          Are you looking to expand your knowledge, learn new skills, or advance
          your career? Our comprehensive collection of online courses offers
          flexible, self-paced learning opportunities to fit your busy schedule
          and interests.
        </p>
        <h2>Why Choose Our Online Courses?</h2>
        <ul>
          {why.map(([t, d]) => (
            <li key={t}>
              <strong>{t}</strong> {d}
            </li>
          ))}
        </ul>
        <h2>Featured Courses</h2>
        <p>Some of our most popular online courses include:</p>
        <ul>
          {courses.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <h2>Who Can Benefit from Online Courses?</h2>
        <p>Our online courses are designed for:</p>
        <ul>
          {who.map(([t, d]) => (
            <li key={t}>
              <strong>{t}</strong> {d}
            </li>
          ))}
        </ul>
        <h2>Start Your Learning Journey Today</h2>
        <p>
          Browse our catalog of online courses and find the perfect fit for your
          goals. Invest in yourself and unlock your full potential with our
          accessible and engaging learning experiences.
        </p>
      </article>
    </>
  );
}
