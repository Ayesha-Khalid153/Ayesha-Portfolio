import Ayesha from "./assets/ayesha.png"
import finesoft from "./assets/images/Fine Soft.png"
import Simp from './assets/images/simp.png'
import Premium from './assets/images/Premium Scouting Hyb.png'
import nexa from './assets/images/Nexa.png'
import logo from './assets/images/logo.png'
import TAAS from './assets/images/TAAS.png'

const logotext = "Ayesha";
const meta = {
    title: "Ayesha Khalid",
    description: "I’m Ayesha Khalid UI/UX Designer _ Currently Working at DevArtitect, Pakistan",
};

const introdata = {
    title: "I’m Ayesha Khalid",
    animated: {
        first: "I love Designing and managing events",
        second: "I design cool websites and active in Mnanaging Tech Events",
        third: "I Design mobile apps and web apps Interfaces at Figma",
    },
    description: " Creative professional with experience in graphic design, social media, mentoring, and teaching 50+ students,with a focus on AI and diversity events",
    your_img_url: Ayesha,
};

const dataabout = {
    title: "a bit about myself",
    aboutme:
        "I’m Ayesha Khalid, a passionate UI/UX Designer and creative problem-solver with a strong eye for detail and a love for building meaningful digital experiences. My journey blends the art of design innovation with the energy of people leadership — from crafting intuitive Figma prototypes to managing impactful events like I managed ITEC 2025 as a lead and IDEAL Lab Orientation as an Organizer. Beyond design, I thrive in team collaboration, event organization, and community engagement. As a lead organizer and active participant in multiple tech and creative events, I’ve honed my communication, coordination, and leadership skills — the foundation of my growing passion for Human Resource development. Driven by creativity and empathy, I aim to bridge design, teamwork, and leadership — empowering teams, fostering innovation, and inspiring others to grow alongside me."
};

const worktimeline = [{
    jobtitle: "Designer at DevArtitect",
    where: "Remote",
    date: "2024 - Present",
},
{
    jobtitle: "Designer at FineSoft",
    where: "Remote & Project Base",
    date: "2025",
},
{
    jobtitle: "Designer at  IDEAL Lab",
    where: "University of Engineering & Technology, Lahore",
    date: "2025",
},
{
    jobtitle: "EX-Teaching Assistant at UET",
    where: "University of Engineering & Technology, Lahore",
    date: "2024-2025",
},
];

const skills = [{
    name: "Figma",
    value: 90,
},
{
    name: "Canva",
    value: 90,
},
{
    name: "Event Management",
    value: 95,
},
{
    name: "HTML5",
    value: 80,
},
{
    name: "CSS",
    value: 60,
},
{
    name: "Javascript",
    value: 50,
},
{
    name: "Python",
    value: 75,
},
];

const services = [
    {
        title: "UI & UX Design",
        description:
            "Experienced in creating intuitive and visually appealing interfaces using Figma, focusing on responsive, mobile-first design and user-centered layouts. Designed engaging UIs for apps like Divine Glam, Plant Shop, and Traffic Accident Alerting System with an emphasis on usability, accessibility, and smooth user experience."
    },
    {
        title: "Figma Developer",
        description:
            "Proficient in Figma for wireframing, prototyping, and UI implementation. Skilled in translating ideas into interactive prototypes, applying modern design principles, and ensuring pixel-perfect alignment between design and code."
    },
    {
        title: "Event Manager",
        description:
            "Served as Lead Organizer for IDEAL Lab 2025 Orientation,Lead for ITEC 2025, managing planning, coordination, and logistics for a large-scale tech event. Skilled in handling teams, communication, and execution of technical workshops and community events."
    },
    {
        title: "HR Enthusiast",
        description:
            "Active in managing people, coordinating with diverse teams, and supporting event and workshop organization. Demonstrates strong interpersonal and leadership skills developed through mentoring, teaching, and collaborative projects."
    },
    {
        title: "Social Media Manager",
        description:
            "Engaged in promoting company like DevArtitect through social media channels, driving engagement and awareness. Experienced in branding, identity design, and visual communication using Canva and Figma."
    },
    {
    title: "Teaching Assistant",
    description:
        "Assisted in teaching undergraduate courses at the university level, supporting students in understanding the core concepts in related courses. Contributed to classroom instruction, assignment evaluation, and one-on-one student guidance to enhance learning outcomes and creative problem-solving skills."
    }

];

const dataportfolio = [
  {
    img: finesoft,
    description: "A modern and responsive web design created for a footwear manufacturing company. (Design details are confidential — please contact me for more information.)",
    link: "#",
  },
  {
    img: Simp,
    description: "An elegant and user-centric UI/UX design developed for a dating application named Simp. (Design details are confidential — please contact me for more information.)",
    link: "#",
  },
  {
    img: Premium,
    description: "A premium interface concept designed for a sports betting platform. (Design details are confidential — please contact me for more information.)",
    link: "#",
  },
  {
    img: nexa,
    description: "A Unified-AI automated Project Management tool (Design details are confidential — please contact me for more information.)",
    link: "#",
  },
    {
        img: logo,
        description: "Logo for a company (Design details are confidential — please contact me for more information.)",
        link: "#",
    },
    {
        img: TAAS,
        description: "Traffic Accident Alerting System Design for a mobile App for Semester Project  (Design details are confidential — please contact me for more information.)",
        link: "#",
    },

];


const contactConfig = {
    YOUR_EMAIL: "aishakhalid9881@gmail.com",
    YOUR_FONE: "+92 344-4571722",
    description:
        "I’m always open to creative collaborations, event opportunities, and discussions about design, leadership, and innovation. Whether it’s UI/UX design, managing impactful events, or exploring HR growth, feel free to reach out — let’s connect and create something meaningful together!",

    // Use environment variables for security
    YOUR_SERVICE_ID: process.env.REACT_APP_EMAILJS_SERVICE_ID,
    YOUR_TEMPLATE_ID: process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
    YOUR_USER_ID: process.env.REACT_APP_EMAILJS_USER_ID,
};



const socialprofils = {
    github: "https://github.com/Ayesha-Khalid153",
    instagram: "https://www.instagram.com/ayesha_stalker?igsh=cXp5YWd4bTN6ZWNh",
    linkedin: "https://www.linkedin.com/in/ayesha-khalid-1172a9262/",
};
export {
    meta,
    dataabout,
    dataportfolio,
    worktimeline,
    skills,
    services,
    introdata,
    contactConfig,
    socialprofils,
    logotext,
};