import { teamMembers } from "@/lib/team";

export const heroStats = [
  { label: "PROJECTS DELIVERED", value: "20+" },
  { label: "HAPPY CLIENTS", value: "20+" },
  { label: "SUCCESS RATE", value: "99%" },
  { label: "YEARS OF EXPERIENCE", value: "5+" },
] as const;

export const heroTech = [
  "Java Script",
  "Python",
  "Backend",
  "Frontend",
  "Database",
  "Cloud Deployment",
] as const;

export const heroServices = [
  {
    title: "Web Development",
    desc: "High-performance apps, APIs, and platforms engineered for scale.",
    icon: "web",
  },
  {
    title: "App Development",
    desc: "Native-feel experiences with obsessive polish and performance.",
    icon: "mobile",
  },
  {
    title: "UI/UX Design",
    desc: "Product flows that convert — research-backed and brand-sharp.",
    icon: "ux",
  },
  {
    title: "Brand Identity",
    desc: "Visual systems that feel premium, cohesive, and unforgettable.",
    icon: "brand",
  },
  {
    title: "AI Solutions",
    desc: "Practical intelligence — automation, assistants, and data products.",
    icon: "ai",
  },
] as const;

export const heroFeatures = [
  { title: "Lightning Fast", icon: "zap" as const },
  { title: "Secure & Scalable", icon: "shield" as const },
  { title: "Future Ready", icon: "spark" as const },
];

export const heroTeam = teamMembers.map(({ name, role, initials, image }) => ({
  name,
  role,
  initials,
  image,
}));
