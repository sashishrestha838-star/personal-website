import {
  BarChart3,
  BellRing,
  ChartNoAxesCombined,
  CheckCircle2,
  ClipboardCheck,
  Gauge,
  LineChart,
  LucideIcon,
  Megaphone,
  MessageCircle,
  MousePointer2,
  RefreshCw,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

export const siteConfig = {
  name: "Sashi Meta Ads",
  title: "Meta Ads Growth Partner for Predictable Leads and Sales",
  description:
    "A conversion-focused Meta Ads Growth Partner helping businesses turn paid traffic into a predictable customer acquisition system.",
  url: "https://sashimetaads.com",
  phone: "+977 9800000000",
  email: "hello@sashimetaads.com",
  whatsappUrl:
    "https://wa.me/9779800000000?text=Hi%20Sashi%2C%20I%27d%20like%20a%20free%20Meta%20Ads%20audit.",
  bookingUrl: "/book-call",
  social: {
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
  },
};

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Results", href: "#results" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export const trustStats = [
  { label: "Leads Generated", value: "18,400+" },
  { label: "Avg. Qualified ROAS", value: "4.8x" },
  { label: "Businesses Helped", value: "47+" },
];

export const painPoints = [
  "You keep boosting posts, but the leads are random and rarely qualified.",
  "Sales feel unpredictable, so every slow week becomes stressful.",
  "You do not know if the problem is the ad, the audience, the offer, or the funnel.",
  "Competitors seem to be everywhere while your ad spend quietly disappears.",
];

export const systemPillars: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    title: "Offer and Funnel Strategy",
    description:
      "Clarify the message, landing path, lead magnet, and follow-up flow before money goes into ads.",
    icon: Sparkles,
  },
  {
    title: "Precision Campaign Build",
    description:
      "Structure campaigns around intent, creative angles, retargeting, and conversion signals.",
    icon: Target,
  },
  {
    title: "Optimization Rhythm",
    description:
      "Weekly decisions based on cost per lead, lead quality, booked calls, and revenue movement.",
    icon: Gauge,
  },
];

export const services: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    title: "Meta Ads Management",
    description:
      "Campaign planning, launch, testing, and scaling across Facebook and Instagram.",
    icon: Megaphone,
  },
  {
    title: "Lead Generation Funnels",
    description:
      "Landing pages and lead flows built to turn paid traffic into real conversations.",
    icon: MousePointer2,
  },
  {
    title: "Retargeting Campaigns",
    description:
      "Nurture warm audiences and bring back visitors who were not ready on the first click.",
    icon: RefreshCw,
  },
  {
    title: "Creative Strategy",
    description:
      "Ad angles, hooks, and creative testing plans that speak to buyer pain and intent.",
    icon: Zap,
  },
  {
    title: "Conversion Optimization",
    description:
      "Improve forms, offers, pages, and follow-up so more leads become revenue.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Performance Tracking",
    description:
      "Clear dashboards for spend, leads, booked calls, cost per acquisition, and ROI.",
    icon: BarChart3,
  },
];

export const results = [
  { value: "312%", label: "pipeline growth for a service business" },
  { value: "41%", label: "lower cost per qualified lead after rebuild" },
  { value: "6.2x", label: "best monthly return on ad spend" },
  { value: "9 days", label: "to first booked-call lift after launch" },
];

export const caseStudies = [
  {
    industry: "Real Estate",
    title: "From inconsistent referrals to daily qualified buyer inquiries.",
    challenge:
      "The team relied on referrals and boosted listings with no clear follow-up system.",
    strategy:
      "Built a lead magnet, segmented buyer audiences, and installed retargeting around intent signals.",
    results: ["728 leads in 60 days", "37 booked consultations", "38% lower CPL"],
  },
  {
    industry: "Coaching",
    title: "Turned cold traffic into a predictable call-booking engine.",
    challenge:
      "High-ticket offer, low trust, and ad creative that sounded like everyone else.",
    strategy:
      "Repositioned the offer, launched authority creatives, and tracked booked calls instead of vanity leads.",
    results: ["4.9x ROAS", "21 sales calls/month", "3 winning creative angles"],
  },
  {
    industry: "Local Clinic",
    title: "Reduced wasted ad spend and filled the weekly appointment calendar.",
    challenge:
      "Ads were getting clicks, but staff could not tell which campaigns produced patients.",
    strategy:
      "Rebuilt campaigns around service intent, WhatsApp follow-up, and appointment-level reporting.",
    results: ["54 appointments", "29% lower CPA", "2.7x revenue lift"],
  },
];

export const testimonials = [
  {
    quote:
      "We finally understood what our ads were doing. Within the first month, we had a steady flow of qualified inquiries instead of random messages.",
    name: "Anita Sharma",
    role: "Founder, Premium Interiors",
    result: "3.8x lead volume",
  },
  {
    quote:
      "This felt different from agency reports. Sashi connected the ads, funnel, and sales follow-up so we could see where revenue was actually coming from.",
    name: "Rohit Manandhar",
    role: "Director, Growth Clinic",
    result: "42 booked calls",
  },
  {
    quote:
      "We stopped guessing. Every week had clear tests, clear numbers, and clear next steps. Our cost per lead dropped without lowering quality.",
    name: "Mina Karki",
    role: "Owner, EduPath Consulting",
    result: "35% lower CPL",
  },
];

export const processSteps: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    title: "Strategy",
    description:
      "Audit your offer, market, funnel, tracking, and sales process to find the real bottleneck.",
    icon: SearchCheck,
  },
  {
    title: "Funnel Setup",
    description:
      "Build or improve the lead path, landing page, WhatsApp flow, and conversion tracking.",
    icon: ClipboardCheck,
  },
  {
    title: "Launch & Optimization",
    description:
      "Launch campaigns, test creative angles, monitor lead quality, and make weekly decisions.",
    icon: BellRing,
  },
  {
    title: "Scaling",
    description:
      "Increase spend only when the system is producing stable leads, calls, and revenue.",
    icon: TrendingUp,
  },
];

export const benefits: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    title: "Predictable Leads",
    description: "Know where the next qualified inquiries are coming from.",
    icon: Users,
  },
  {
    title: "Better ROI",
    description: "Spend on campaigns that prove they can move pipeline and revenue.",
    icon: LineChart,
  },
  {
    title: "Stable Revenue",
    description: "Replace slow-week panic with a measurable acquisition engine.",
    icon: ShieldCheck,
  },
  {
    title: "Less Stress",
    description: "Get clear reporting, priorities, and decisions instead of ad chaos.",
    icon: CheckCircle2,
  },
  {
    title: "Scalable Growth",
    description: "Scale campaigns when the math supports it, not when hope demands it.",
    icon: TrendingUp,
  },
  {
    title: "Marketing Confidence",
    description: "Understand what is happening and why each move is being made.",
    icon: MessageCircle,
  },
];

export const faqs = [
  {
    question: "What if Meta Ads do not work for my business?",
    answer:
      "The first step is an audit. If the offer, audience, margin, or sales process cannot support paid acquisition yet, you will hear that clearly before we recommend spending more.",
  },
  {
    question: "What if I have been burned by agencies before?",
    answer:
      "You will get transparent priorities, simple reporting, and decisions tied to lead quality and revenue. The goal is clarity, not confusing dashboards.",
  },
  {
    question: "How much budget do I need?",
    answer:
      "Most service businesses should be ready to test with a focused monthly ad budget and enough sales capacity to follow up quickly. The exact number depends on your industry and offer.",
  },
  {
    question: "How long before I see results?",
    answer:
      "Early signal often appears in the first 2 to 4 weeks, but stable scaling usually requires testing creative, audiences, funnel conversion, and follow-up quality over multiple cycles.",
  },
  {
    question: "Will I understand what is happening with my ads?",
    answer:
      "Yes. Reporting is built around plain-language metrics: spend, lead quality, cost per qualified lead, booked calls, sales opportunities, and next actions.",
  },
];
