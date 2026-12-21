import PageHero from "@/components/PageHero";
import Placeholder from "@/components/Placeholder";
import BookingCTA from "@/components/BookingCTA";
export default function About() {
  return (
    <>
      {/* <PageHero
        eyebrow="GET TO KNOW THE HEART BEHIND THE WORK"
        title={
          <>
            Hello & <em>welcome.</em>
          </>
        }
        text="A little about the person and purpose behind The Healing Experience."
        imageLabel="Portrait image placeholder"
      /> */}
      <section className="profile-section section-pad">
        <Placeholder label="Dr. Zelina Chinwoh portrait placeholder" portrait />
        <div>
          <span className="eyebrow">MEET YOUR GUIDE</span>
          <h2>
            Dr. Zelina Chinwoh, <em>DSW, LCSW</em>
          </h2>
          <p>
            Dr. Zelina Chinwoh is a licensed clinical psychotherapist, U.S. Army
            veteran, and Doctor of Social Work with over 15 years of clinical
            experience in mental health, human behavior, and trauma-informed
            therapeutic practice.
          </p>
          <p>
            She specializes in narcissistic family dynamics, faith-based
            counseling, life transitions, depression, anxiety, and unresolved
            inner-child dynamics, helping individuals navigate healing, personal
            growth, and emotional well-being.
          </p>
          <p>
            Dr. Chinwoh earned her Bachelor of Social Work from Southern
            University and A&M College, her Master of Social Work from Louisiana
            State University, and her Doctor of Social Work from Walden
            University.
          </p>
          <p>
            She also serves as a diversity, equity, and inclusion expert,
            facilitating cultural competence and connection training for
            businesses and organizations.
          </p>
          <a className="button button-dark" href="/schedule">
            Connect with Dr. Zelina ↗
          </a>
        </div>
      </section>
      <section className="values-section section-pad">
        <div>
          <span className="eyebrow">OUR APPROACH</span>
          <h2>
            Care that sees the <em>whole person.</em>
          </h2>
        </div>
        <div className="values-grid">
          <article>
            <b>01</b>
            <h3>Compassion</h3>
            <p>Meet yourself with kindness, patience, and understanding.</p>
          </article>
          <article>
            <b>02</b>
            <h3>Whole-person care</h3>
            <p>
              Honor the connection between personal, emotional, and professional
              wellbeing.
            </p>
          </article>
          <article>
            <b>03</b>
            <h3>Empowerment</h3>
            <p>
              Build insight and tools that help you move forward with
              confidence.
            </p>
          </article>
        </div>
      </section>
      <BookingCTA />
    </>
  );
}
