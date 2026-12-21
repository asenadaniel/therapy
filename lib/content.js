// ---- Online booking ----
// Use ONE provider at a time: set SCHEDULER to "acuity" or "calendly" and paste that provider's link.
const SCHEDULER = "acuity";
const ACUITY_URL = "https://healingexperiencesheduling.as.me/";
const CALENDLY_URL = ""; // e.g. "https://calendly.com/your-name/30min"
const SCHEDULER_URL = SCHEDULER === "calendly" ? CALENDLY_URL : ACUITY_URL;

export const site = {
  scheduler: SCHEDULER,
  bookingEmbedUrl: SCHEDULER_URL,
  name: "The Healing Experience",
  email: "thehealingexperiencenow@gmail.com",
  phone: "(470) 798-5827",
  booking: SCHEDULER_URL || "/schedule",
  growTherapy: "https://growtherapy.com/",
  skool: "https://www.skool.com/",
  amazon: "https://www.amazon.com/",
  instagram: "https://www.instagram.com/",
  youtube: "https://www.youtube.com/",
};

export const posts = [
  { slug: "why-your-inner-child-mother-wound-shows-up-in-adulthood", title: "Why Your Inner Child Mother Wound Shows Up in Adulthood", excerpt: "Your mother wound is often a silent reminder of the hurt your younger self carried alone.", date: "December 16, 2025", category: "Healing & Growth" },
  { slug: "the-black-sheep-is-always-the-problem", title: "The Black Sheep Is Always the ‘Problem’", excerpt: "In a dysfunctional narcissistic family, there is often one person who carries a label they never deserved.", date: "December 16, 2025", category: "Family Dynamics" },
  { slug: "why-your-narcissistic-parents-hate-you-going-no-contact", title: "Why Your Narcissistic Parents ‘Hate’ You Going No Contact", excerpt: "Going no contact with a narcissistic parent is one of the hardest and most misunderstood decisions.", date: "December 16, 2025", category: "Relationships" },
];

export const services = [
  { title: "Coaching Services", text: "Supportive, goal-centered guidance to help individuals improve motivation, decision-making, confidence, and overall personal growth.", href: "/schedule", image: "Coaching session" },
  { title: "Therapy Services", text: "Compassionate, evidence-based care supporting emotional wellness, personal growth, and healing.", href: "/schedule", image: "Therapy session" },
  { title: "Courses & Live Webinars", text: "Learn to break old patterns, build confidence, understand emotional dynamics, and reclaim your identity.", href: "/services/online-courses", image: "Online learning" },
  { title: "Free Online Community", text: "An online space for healing from toxic family dynamics, emotional wounds, and unhealthy relationship patterns.", href: "/services/online-courses", image: "Community" },
];
