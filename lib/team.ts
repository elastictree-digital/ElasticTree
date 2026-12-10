export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  linkedin: string;
  email: string;
  bio: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "sunil",
    name: "Sunil George Mukkath",
    role: "Founder & Director",
    image: "/team/sunil-mukkath.jpg",
    linkedin: "https://www.linkedin.com/in/sunil-mukkath-19aba712/",
    email: "sunilmukkath@elastictree.com",
    bio: "Sunil has spent nearly two decades exploring one central question: why do people do what they do? Following research roles at TNS (now Kantar) and Nielsen India, he founded Elastic Tree, a boutique consultancy focused on human-centred insights. He has worked across industries, audiences, and methodologies, driven by a curiosity about the people behind the data. Recently, his focus has expanded into coding and AI to make research smarter and more insightful. Outside work, Sunil runs ET Agro, an agroforestry venture rooted in sustainable agriculture.",
  },
  {
    id: "ambika",
    name: "Ambika Chandrasekar",
    role: "Head of Qualitative Research & Consumer Insights",
    image: "/team/ambika-chandrasekar.jpg",
    linkedin: "https://www.linkedin.com/in/ambika-chandrasekar-259a585a/",
    email: "ambika@elastictree.com",
    bio: "Ambika is a market research veteran with over 35 years of experience spanning a wide array of sectors. Following key roles at Hansa Research Group, Euromonitor, and RK Swamy BBDO, she now leads Qualitative Research at Elastic Tree. Throughout her career, she has studied the evolving Indian consumer, helping clients navigate the “many Indias” that coexist. She is particularly recognised for bringing deep nuance to consumer understanding across southern India and uncovering rich human narratives where data and consumer voices meet. Outside work, she is an avid birdwatcher and nature blogger.",
  },
  {
    id: "ravikumar",
    name: "Ravikumar Narayanan",
    role: "Director — Strategy & Insights",
    image: "/team/ravikumar-jayaprakash.jpg",
    linkedin: "https://www.linkedin.com/in/ravikumar-narayanan/",
    email: "ravikumar.narayanan@elastictree.com",
    bio: "Ravi is a consumer insights professional with over 25 years of experience across Kantar, Nielsen, HP, and Dynata, and currently leads strategic projects and Public Opinion Research at Elastic Tree. Combining an exploratory mindset with a process-driven approach, he translates consumer needs into practical strategy. He has led large-scale primary research across FMCG, technology, BFSI, and retail in Indian and global markets. His recent focus centres on improving measurement accuracy and applying public insights to citizen-centric policy initiatives, acting as a collaborative partner for complex challenges.",
  },
  {
    id: "shilaja",
    name: "Shilaja Balasubramanian",
    role: "Research Director",
    image: "/team/shilaja-balasubramanian.jpg",
    linkedin: "https://www.linkedin.com/in/shilaja-balasubramanian-5a505917/",
    email: "shilaja@elastictree.com",
    bio: "Shilaja is a market research professional with over 18 years of experience. Following her tenure at Kantar/IMRB, she now serves as a lead researcher at Elastic Tree, seamlessly combining quantitative and qualitative approaches to deliver holistic, cross-methodology insights. Known for her sharp attention to detail and ability to bring structured thinking to ambiguous business challenges, she drives strategy and research delivery.",
  },
];

export const aboutStats = [
  { value: "100,000+", label: "Responses Surveyed", desc: "Surveyed and analysed more than 1 lakh responses", accent: "#2dd4bf" },
  { value: "800+", label: "Projects Delivered", desc: "Successfully handled more than 800 projects", accent: "#e8a820" },
  { value: "200+", label: "Clients Worldwide", desc: "Worked with clients across India and overseas", accent: "#38bdf8" },
  { value: "74%", label: "Repeat Business", desc: "Nearly 3 in 4 projects are from repeat clients", accent: "#5eead4" },
];

export const companyIntro = {
  lead: "Elastic Tree studies how people think, choose, and act — helping brands make decisions grounded in reality, not just survey responses.",
  body: "Formed by a group of experienced researchers in 2014, the company has been servicing clients across industries and has established itself as a credible MR partner to several leading brands, in India and overseas.",
};

export const offices = [
  {
    city: "Chennai",
    address: "3B, Krshnika Apartments, 1/26, Avenue Rd, Nungambakkam, Chennai, Tamil Nadu 600034",
  },
];
