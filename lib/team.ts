export type TeamMember = {
  name: string;
  role: string;
  initials: string;
  bio: string;
  image?: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Malik Shehroz Ali",
    role: "Full Stack Developer",
    initials: "MSA",
    bio: "Architects end-to-end products — from system design and APIs to cinematic interfaces that ship on real deadlines.",
    image: "/team/malik-shehroz-ali.png",
  },
  {
    name: "Umair Riaz",
    role: "Full Stack Developer & Social Engineer",
    initials: "UR",
    bio: "Builds reliable full-stack features and keeps delivery tight across client communication and execution.",
    image: "/team/umair-riaz.jpeg",
  },
  {
    name: "Malik Ibrahim Jamil",
    role: "Data Scientist & AI Engineer",
    initials: "MIJ",
    bio: "Turns data and models into production-ready intelligence — automation, insights, and AI that teams actually use.",
  },
];
