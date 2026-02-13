import { ProfileData } from './types';

export const RESUME_DATA: ProfileData = {
  name: "Alex Chen",
  title: "Senior Creative Developer",
  bio: "I craft digital experiences that blend high-performance engineering with stunning interactive design. Specializing in React, WebGL, and Generative AI, I build applications that feel alive.",
  email: "alex.chen@example.com",
  location: "San Francisco, CA",
  avatarUrl: "https://picsum.photos/id/64/400/400",
  socials: [
    { platform: "GitHub", url: "https://github.com", iconName: "Github" },
    { platform: "LinkedIn", url: "https://linkedin.com", iconName: "Linkedin" },
    { platform: "Twitter", url: "https://twitter.com", iconName: "Twitter" }
  ],
  experience: [
    {
      id: "1",
      role: "Lead Frontend Engineer",
      company: "Nebula Stream",
      period: "2021 - Present",
      description: "Spearheaded the migration to Next.js 14, improving LCP by 40%. Led a team of 6 developers building a real-time collaborative video editing platform used by 2M+ users.",
      technologies: ["React", "TypeScript", "WebRTC", "WebGL"]
    },
    {
      id: "2",
      role: "Senior UI Developer",
      company: "Aura Design",
      period: "2019 - 2021",
      description: "Created a proprietary design system adopted by 4 distinct product lines. Implemented complex data visualizations for fintech clients using D3 and Three.js.",
      technologies: ["Vue.js", "D3.js", "Tailwind", "Framer Motion"]
    },
    {
      id: "3",
      role: "Creative Coder",
      company: "Pixel Forge",
      period: "2017 - 2019",
      description: "Developed award-winning marketing sites for Fortune 500 clients. Focused on micro-interactions and scroll-linked animations.",
      technologies: ["JavaScript", "GSAP", "HTML5 Canvas"]
    }
  ],
  projects: [
    {
      id: "p1",
      title: "EcoSphere",
      description: "A 3D interactive globe visualizing real-time climate data. Uses WebGL for rendering and public APIs for live weather patterns.",
      imageUrl: "https://picsum.photos/id/10/800/600",
      tags: ["Three.js", "React", "WebGL"],
      link: "#"
    },
    {
      id: "p2",
      title: "MindFlow",
      description: "AI-powered productivity workspace that organizes notes automatically using LLMs. Features a calm, distraction-free UI.",
      imageUrl: "https://picsum.photos/id/20/800/600",
      tags: ["Gemini API", "Next.js", "Tailwind"],
      link: "#"
    },
    {
      id: "p3",
      title: "Sonic Canvas",
      description: "A browser-based synthesizer that turns drawing on a canvas into musical compositions.",
      imageUrl: "https://picsum.photos/id/30/800/600",
      tags: ["Web Audio API", "Canvas", "TypeScript"],
      link: "#"
    }
  ],
  skills: [
    {
      category: "Frontend Core",
      skills: ["React 18", "TypeScript", "Next.js", "HTML5/CSS3"]
    },
    {
      category: "Styling & Motion",
      skills: ["Tailwind CSS", "Framer Motion", "GSAP", "Three.js"]
    },
    {
      category: "Backend & Tools",
      skills: ["Node.js", "PostgreSQL", "Docker", "AWS", "Git"]
    },
    {
      category: "Design",
      skills: ["Figma", "UI/UX Principles", "Accessibility (a11y)", "Prototyping"]
    }
  ]
};

export const SYSTEM_INSTRUCTION = `
You are an AI assistant representing Alex Chen.
Your goal is to answer questions about Alex's professional background, skills, and experience based ONLY on the following resume data.
Be polite, professional, yet slightly witty and creative.
If asked about contact info, provide the email.
If asked about something not in the resume, politely say you don't have that information.

RESUME DATA:
${JSON.stringify(RESUME_DATA)}
`;
