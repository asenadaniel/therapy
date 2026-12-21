// import Link from "next/link";
// import { ArrowRight, ArrowUpRight, Heart, Leaf, Flower2, Sparkles, BookOpen, Users, Brain, HandHeart } from "lucide-react";
// import Placeholder from "@/components/Placeholder";
// import SectionHeading from "@/components/SectionHeading";
// import ServiceCard from "@/components/ServiceCard";
// import BlogCard from "@/components/BlogCard";
// import BookingCTA from "@/components/BookingCTA";
// import Reveal from "@/components/Reveal";
// import { services } from "@/lib/content";
// import { getPosts } from "@/lib/blog";

// export const revalidate = 60;

// function WaveDivider({ variant = "bottom" }) { return <div className={`wave-divider ${variant}`} aria-hidden="true"><svg viewBox="0 0 1440 170" preserveAspectRatio="none"><path d="M0 78 C120 5 190 18 300 91 S490 130 610 75 810 5 940 76 1130 140 1260 68 1380 32 1440 70 V170 H0Z" fill="#f3e3fb"/><path d="M0 112 C150 42 220 64 340 115 S540 155 680 104 860 48 1000 110 1200 145 1320 100 1400 82 1440 108 V170 H0Z" fill="#e8c7f7" opacity=".9"/><path d="M0 140 C150 82 250 92 370 135 S580 170 720 132 920 85 1060 135 1240 160 1360 130 1420 120 1440 133 V170 H0Z" fill="#dcb0f1" opacity=".8"/></svg></div> }

// export default async function Home() { const posts = (await getPosts()).slice(0, 3); return <>
//   <section className="home-hero">
//     <video className="hero-video" autoPlay muted loop playsInline preload="metadata" poster="/videos/hero-poster.jpg" aria-hidden="true"><source src="/videos/hero.mp4" type="video/mp4"/></video>
//     <div className="hero-floral-glow" aria-hidden="true"/><Reveal className="home-hero-copy" y={16}>
//       <h1>And Now We Heal...</h1>
//       <Link className="hero-purple-button" href="/schedule">Click Here To Start Your New Journey <ArrowRight size={16}/></Link>
//     </Reveal>
//   </section>

//   <section className="welcome-section">
//     <Reveal className="welcome-inner">
//       <div className="welcome-copy"><h2>Welcome to The Healing Experience!</h2><h3>"Providing Trauma-Informed &amp; Faith-Based Counseling"</h3>
//         <p>In a world filled with fast-paced living and constant demands, it’s essential to find balance and reconnect with your true self. Our holistic services are tailored to your unique needs, designed to help you tap into your inner wisdom, embrace self-care, and foster sustainable, meaningful growth.</p>
//         <p>Your personal and professional well-being is our priority, and we’re dedicated to helping you embrace transformation toward your highest potential through our psychotherapy services, personal development, faith-based counseling, and inclusive organizational wellness consulting &amp; services.</p>
//         <p className="welcome-signoff">Best,<strong>Dr. Zelina Chinwoh, DSW, LCSW</strong><span>CEO &amp; Lead Psychotherapist</span></p>
//       </div>
//       <Placeholder label="Therapy session photograph placeholder" className="welcome-photo"/>
//     </Reveal><WaveDivider/>
//   </section>

//   <section className="about-home-section">
//     <Reveal className="about-home-inner">
//       <Placeholder label="Dr. Zelina portrait placeholder" portrait className="about-home-photo"/>
//       <div className="about-home-copy"><h2>About Me</h2><h3>Dr. Zelina Chinwoh, DSW, LCSW</h3>
//         <p>I am quite delighted that you are here! I am a licensed clinical psychotherapist, also a retired army veteran and published author. With over 15 years of clinical and therapeutic experience, I possess extensive clinical expertise in the field of human behavioral and holistic therapeutic practices.</p>
//         <p>My educational background includes a Bachelor of Social Work (BSW) from Southern University and A&amp;M College, a Master of Social Work (MSW) from Louisiana State University, and a Doctor of Social Work (DSW) from Walden University.</p>
//         <p>I am currently licensed as a Clinical Licensed Social Worker (LCSW).</p>
//         <p>My passion lies in inspiring individuals to embrace their authentic selves and life purpose while being bold and powerful. With a holistic strength-based therapeutic and faith-based approach, I specialize in faith-based counseling, life transitions, depression, anxiety, and unresolved inner child dynamics.</p>
//         <Link className="purple-text-link" href="/about-us">Learn more about Dr. Zelina <ArrowRight size={15}/></Link>
//       </div>
//     </Reveal><WaveDivider variant="about-wave"/>
//   </section>

//   <section className="home-services section-pad"><SectionHeading centered eyebrow="SUPPORT FOR YOUR JOURNEY" title={<>Services &amp; <em>Trainings</em></>} text="Thoughtful support for personal healing, professional development, and healthier workplaces."/><Reveal className="service-grid">{services.map((item,i)=><ServiceCard key={item.title} item={item} index={i}/>)}</Reveal><div className="center-action"><Link href="/services" className="hero-purple-button">Explore All Services <ArrowRight size={16}/></Link></div></section>

//   <section className="home-workplace section-pad"><div className="home-workplace-copy"><span className="eyebrow">THE BALANCED WORKPLACE EXPERIENCE</span><h2>Creating workplaces where people can <em>thrive.</em></h2><p>We partner with organizations to nurture exceptional leadership, promote teamwork, enhance communication, and embrace diversity. Our consulting and training solutions are tailored to your people and your goals.</p><ul><li>Workplace emotional intelligence</li><li>Organizational culture change</li><li>Executive leadership development</li><li>Workplace harmony and cohesion</li></ul><Link href="/services/business-coaching" className="purple-text-link">Discover workplace wellness <ArrowRight size={15}/></Link></div><Placeholder label="Workplace collaboration photograph placeholder" className="workplace-home-photo"/></section>

//   <section className="home-personal-growth section-pad"><div className="growth-visual"><div className="growth-orbit orbit-a"/><div className="growth-orbit orbit-b"/><div className="growth-center"><Flower2 size={50}/><span>GROW AT<br/>YOUR PACE</span></div></div><div><span className="eyebrow">LEARN · REFLECT · TRANSFORM</span><h2>Products, Webinars <em>&amp; Courses</em></h2><p>In a world where continuous learning is paramount, explore a curated collection of products and courses designed to empower your personal and professional growth.</p><div className="growth-links"><Link href="/services/online-courses"><BookOpen/> Explore online courses <ArrowUpRight size={15}/></Link><Link href="/my-books"><Leaf/> Discover books &amp; resources <ArrowUpRight size={15}/></Link></div></div></section>

//   <section className="home-quote"><span>“</span><blockquote>A journey of a thousand miles begins with a single step...</blockquote><small>— LAO TZU</small></section>

//   <section className="home-blog section-pad"><SectionHeading centered eyebrow="NOTES FOR THE JOURNEY" title={<>The Healing Experience <em>Blog</em></>} text="Get the latest reflections, guidance, and gentle reminders for your continued growth."/>{posts.length===0?<p className="blog-empty">No posts yet. Please check back soon.</p>:<Reveal className="blog-grid">{posts.map(post=><BlogCard key={post.slug} post={post}/>)}</Reveal>}<div className="center-action"><Link href="/blog" className="purple-text-link">Read more from the blog <ArrowRight size={15}/></Link></div></section>

//   <section className="home-contact-band"><div><span className="eyebrow">YOUR NEXT STEP STARTS HERE</span><h2>Interested in our <em>services?</em></h2><p>We’re here to answer your questions and help you find the support that fits your needs.</p></div><Link href="/schedule" className="hero-purple-button">Click here to schedule now <ArrowRight size={16}/></Link></section>
//   <BookingCTA/>
// </>; }

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Heart, Leaf, Flower2, Sparkles, BookOpen, Users, Brain, HandHeart } from "lucide-react";
import Placeholder from "@/components/Placeholder";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import BlogCard from "@/components/BlogCard";
import BookingCTA from "@/components/BookingCTA";
import Reveal from "@/components/Reveal";
import Waves from "@/components/Waves";
import { site } from "@/lib/content";
import { getPosts } from "@/lib/blog";

export const revalidate = 60;

const orgAreas=["Workplace Emotional Intelligence","Organizational Culture Change","Synergy Solutions Consulting","Executive Leadership Development","Organizational Cohesion /Workplace Harmony","Corporate/Executive Burnout Coaching"];
const personalAreas=["Self-Re Discovery & Personal Growth","Inner Child Cognitive Restructuring","Narcissism Recovery","Dysfunctional Family Systems","Complex Grief & Loss","Life & Professional Transition"];
const Divider=()=><div className="svc-divider" aria-hidden="true"><span>★</span></div>;

function WaveDivider({ variant = "bottom" }) { return <div className={`wave-divider ${variant}`} aria-hidden="true"><svg viewBox="0 0 1440 170" preserveAspectRatio="none"><path d="M0 78 C120 5 190 18 300 91 S490 130 610 75 810 5 940 76 1130 140 1260 68 1380 32 1440 70 V170 H0Z" fill="#f3e3fb"/><path d="M0 112 C150 42 220 64 340 115 S540 155 680 104 860 48 1000 110 1200 145 1320 100 1400 82 1440 108 V170 H0Z" fill="#e8c7f7" opacity=".9"/><path d="M0 140 C150 82 250 92 370 135 S580 170 720 132 920 85 1060 135 1240 160 1360 130 1420 120 1440 133 V170 H0Z" fill="#dcb0f1" opacity=".8"/></svg></div> }

export default async function Home() { const posts = (await getPosts()).slice(0, 3); return <>
  <section className="home-hero">
    <video className="hero-video" autoPlay muted loop playsInline preload="metadata" poster="/videos/hero-poster.jpg" aria-hidden="true"><source src="/videos/hero.mp4" type="video/mp4"/></video>
    <div className="hero-floral-glow" aria-hidden="true"/><Reveal className="home-hero-copy" y={16}>
      <h1>And Now We Heal...</h1>
      <Link className="hero-purple-button" href="/schedule">Click Here To Start Your New Journey <ArrowRight size={16}/></Link>
    </Reveal>
  </section>

  <section className="welcome-section">
    <Reveal className="welcome-inner">
      <div className="welcome-copy"><h2>Welcome to The Healing Experience!</h2><h3>"Providing Trauma-Informed &amp; Faith-Based Counseling"</h3>
        <p>In a world filled with fast-paced living and constant demands, it’s essential to find balance and reconnect with your true self. Our holistic services are tailored to your unique needs, designed to help you tap into your inner wisdom, embrace self-care, and foster sustainable, meaningful growth.</p>
        <p>Your personal and professional well-being is our priority, and we’re dedicated to helping you embrace transformation toward your highest potential through our psychotherapy services, personal development, faith-based counseling, and inclusive organizational wellness consulting &amp; services.</p>
        <p className="welcome-signoff">Best,<strong>Dr. Zelina Chinwoh, DSW, LCSW</strong><span>CEO &amp; Lead Psychotherapist</span></p>
      </div>
      <Placeholder label="Therapy session photograph placeholder" className="welcome-photo"/>
    </Reveal><WaveDivider/>
  </section>

  <section className="about-home-section">
    <Reveal className="about-home-inner">
      <Placeholder label="Dr. Zelina portrait placeholder" portrait className="about-home-photo"/>
      <div className="about-home-copy"><h2>About Me</h2><h3>Dr. Zelina Chinwoh, DSW, LCSW</h3>
        <p>I am quite delighted that you are here! I am a licensed clinical psychotherapist, also a retired army veteran and published author. With over 15 years of clinical and therapeutic experience, I possess extensive clinical expertise in the field of human behavioral and holistic therapeutic practices.</p>
        <p>My educational background includes a Bachelor of Social Work (BSW) from Southern University and A&amp;M College, a Master of Social Work (MSW) from Louisiana State University, and a Doctor of Social Work (DSW) from Walden University.</p>
        <p>I am currently licensed as a Clinical Licensed Social Worker (LCSW).</p>
        <p>My passion lies in inspiring individuals to embrace their authentic selves and life purpose while being bold and powerful. With a holistic strength-based therapeutic and faith-based approach, I specialize in faith-based counseling, life transitions, depression, anxiety, and unresolved inner child dynamics.</p>
        <Link className="purple-text-link" href="/about-us">Learn more about Dr. Zelina <ArrowRight size={15}/></Link>
      </div>
    </Reveal><WaveDivider variant="about-wave"/>
  </section>

  <section className="svc-trainings">
    <Waves className="svc-waves"/>
    <h2 className="svc-main-title">Services &amp; Trainings</h2>
    <Reveal className="svc-row">
      <div className="svc-col"><h3 className="svc-title">Organizational Wellness Consulting</h3><Divider/>
        <p>The Healing Experience created the <strong><em>“The Balanced Workplace Experience”</em></strong> which is committed to working alongside your organization to foster workplace excellence. We specialize in offering dynamic consulting services/ solutions tailored to elevate your team’s potential. Our primary objective is to nurture exceptional leadership, promote teamwork, enhance communication, and embrace diversity.</p>
        <p>Our coaching services are custom-fit to be your catalyst for growth. Unlock your workforce’s potential, approach change with confidence, and create a culture of excellence with the guidance of our experienced coaches.</p></div>
      <div className="svc-col"><h3 className="svc-title">Areas of Expertise</h3><Divider/>
        <ul className="svc-checks">{orgAreas.map(a=><li key={a}>{a}</li>)}</ul></div>
    </Reveal>
    <Reveal className="svc-row">
      <div className="svc-col"><h3 className="svc-title">Personal Development Consulting</h3><Divider/>
        <p>The Healing Experience also offers personal development consulting which are personally tailored to the individual’s needs by providing support with a holistic approach.</p>
        <p>The primary focus of individual coaching is to provide support to help the individual achieve their present goals, overcome challenges, regain control of their personal life, unlock their full potential and enhance their personal capabilities. We can help you reach your greatest potential by creating a great life worth living again.</p>
        <p className="svc-disclaimer"><strong>Disclaimer:</strong> It is essential to acknowledge that coaching services cannot replace medical care or psychotherapy and do not diagnose or treat medical conditions. If you feel that you require a higher level of care, please consult with a mental health or medical provider.</p></div>
      <div className="svc-col"><h3 className="svc-title">Areas of Expertise</h3><Divider/>
        <ul className="svc-checks">{personalAreas.map(a=><li key={a}>{a}</li>)}</ul></div>
    </Reveal>
  </section>

  <section className="svc-products"><Waves className="svc-waves svc-waves-strong"/><Reveal className="svc-center"><h2 className="svc-main-title">Products, Webinars &amp; Courses</h2><p>In a world where continuous learning is paramount, we offer at your convenience a rich array of products and courses. Explore our curated collection designed to empower your personal and professional growth.</p></Reveal></section>



  <section className="svc-interested"><Waves className="svc-waves"/><Reveal className="svc-center"><h2 className="svc-main-title">Interested In Our Services?</h2><p>We’re here to answer your questions and provide more information about our life coaching services.  Schedule  today – Just select date on the calendar to the left of this page and time to confirm session.</p><a className="svc-schedule-btn" href={site.booking} {...(site.booking.startsWith("http")?{target:"_blank",rel:"noopener noreferrer"}:{})}>Click here to schedule now! <span aria-hidden="true">➜</span></a></Reveal></section>

  <section className="home-quote"><span>“</span><blockquote>A journey of a thousand miles begins with a single step...</blockquote><small>— LAO TZU</small></section>

  <section className="home-blog section-pad"><SectionHeading centered eyebrow="NOTES FOR THE JOURNEY" title={<>The Healing Experience <em>Blog</em></>} text="Get the latest reflections, guidance, and gentle reminders for your continued growth."/>{posts.length===0?<p className="blog-empty">No posts yet. Please check back soon.</p>:<Reveal className="blog-grid">{posts.map(post=><BlogCard key={post.slug} post={post}/>)}</Reveal>}<div className="center-action"><Link href="/blog" className="purple-text-link">Read more from the blog <ArrowRight size={15}/></Link></div></section>
</>; }
