// import PageHero from "@/components/PageHero";
// export default function Disclaimer(){return <><PageHero eyebrow="IMPORTANT INFORMATION" title={<>Disclaimer & <em>care.</em></>} text="Please review the following information about the services and content shared through The Healing Experience."/><section className="legal-copy section-pad"><h2>Coaching and educational services</h2><p>Coaching services are designed to support personal development and goal-setting. Coaching is not therapy, counseling, or mental health treatment and does not diagnose or treat medical conditions.</p><h2>Therapy services</h2><p>Therapy services are provided subject to professional eligibility, location, clinical appropriateness, and applicable requirements. Please contact the practice directly for current availability and details.</p><h2>Website information</h2><p>Content on this website is for general informational and educational purposes only. It should not be considered medical advice or a replacement for care from a qualified health professional.</p><h2>Emergency support</h2><p>If you are experiencing an emergency or believe you may harm yourself or someone else, contact local emergency services or go to the nearest emergency department.</p></section></>}

import Waves from "@/components/Waves";
export const metadata = { title: "Disclaimer | The Healing Experience" };
export default function Disclaimer() {
  return (
    <section className="disclaimer-page ">
      <div className="disclaimer-copy">
        <h1>Disclaimer</h1>
        <p>
          The content provided on this website is for informational purposes
          only and should not be construed as medical advice, diagnosis,
          treatment, or prevention of any health issues. This information is not
          intended to replace a personal consultation with a qualified
          healthcare professional. The opinions expressed on this website are
          those of the respective authors and are protected by copyright and
          trademark laws. Descriptions of services offered by my private
          practice on this website are meant solely for informational purposes
          and do not constitute a binding agreement.
        </p>
        <p>
          The information on this website is not intended to offer medical
          advice or recommend any specific treatment. For any concerns regarding
          your mental health or the topics discussed here, please consult with a
          licensed healthcare professional or your personal healthcare provider
          for appropriate medical guidance.
        </p>
      </div>
      <Waves />
    </section>
  );
}
