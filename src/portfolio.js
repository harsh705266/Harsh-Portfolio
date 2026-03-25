/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation
import lpuLogo from "./assets/images/lpu-logo.png";
import hackathonLogo from "./assets/images/hackathon-logo.jpg";
import airbnbImage from "./assets/images/airbnb.png";
import furnitureImage from "./assets/images/furniture.png";
// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Harsh Kumar Rai",
  title: "Hi all, I'm Harsh",
  subTitle: emoji(
    "A passionate Full Stack Web Developer 🚀 having an experience of building Web applications with JavaScript / Reactjs / Nodejs and some other cool libraries and frameworks."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1zWBocGlLoS55dNUTGlc9a14xiSaRqUQ4/view?usp=drive_link", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/harsh705266",
  linkedin: "https://www.linkedin.com/in/hasrh004/",
  gmail: "hrai7052@gmail.com",
  gitlab: "https://gitlab.com/harsh",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "SKILLS",
  subTitle: "LANGUAGES, TOOLS, AND SKILLS I BRING TO THE TABLE",
  skills: [
    emoji(
      "⚡ Languages: C++, Python, Java, JavaScript, HTML, CSS"
    ),
    emoji(
      "⚡ Tools & Platforms: MongoDB, MySQL, Cloudinary, ReactJS, NodeJS, Express.js, Render, Git"
    ),
    emoji(
      "⚡ Soft Skills: Problem-Solving 🧩, Project Management 📋, Adaptability 🌊, Time Management ⏳"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Lovely Professional University",
      logo: lpuLogo,
      subHeader: "Bachelor of Science in Computer Science",
      duration: "August 2023 - present",
      desc: "Pursuing B.Sc. in Computer Science with strong focus on Software Engineering, Computer Networks and Operating Systems.",
      descBullets: [
        "Ranked among top students in the program",
        "Actively learning Full Stack Development",
        "Participated in coding platforms like LeetCode and HackerRank"
      ]
    },
    {
      schoolName: "S.V.M. Inter College Sultanpur, UP",
      logo: "",
      subHeader: "Intermediate",
      duration: "Mar 2020 - Feb 2021",
      desc: "Percentage: 85%",
      descBullets: []
    },
    {
      schoolName: "S.V.M. Inter College Sultanpur, UP",
      logo: "",
      subHeader: "Matriculation",
      duration: "Mar 2018 - Feb 2019",
      desc: "Percentage: 86%",
      descBullets: []
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    },
    {
      Stack: "Programming",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Object-Oriented Programming using C++",
      company: "Lovely Professional University",
      companylogo: lpuLogo,
      date: "Jun 2025 - July 2025",
      desc: "Completed summer training in OOP using C++ with an A grade, gaining hands-on experience in Classes, Objects, Inheritance, Polymorphism, Encapsulation, and Abstraction.",
      descBullets: [
        "Expanded a Student Report Card System using constructors, file handling, and operator overloading, applying OOP principles to improve modularity and reduce code redundancy by 30%."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "SOME RECENT PROJECTS I HAVE WORKED ON",
  projects: [
    {
      projectName: "Wanderlust Travel Listing Website",
      projectDesc: "Oct 2025 - Nov 2025 | Node.js, Express.js, MongoDB, EJS, CSS",
      projectDescBullets: [
        "Built a full-stack travel listing web application using Node.js, Express.js, MongoDB, and EJS, enabling complete CRUD operations for listings and user data.",
        "Streamlined data management by designing efficient Mongoose schemas and implementing CRUD operations, improving backend performance.",
        "Designed an MVC-structured application using EJS, achieving 35% faster load times and better navigation."
      ],
      footerLink: [
        {
          name: "Source Code",
          url: "https://github.com/harsh705266"
        }
      ],
      image: airbnbImage
    },
    {
      projectName: "Furniture Shopping Website",
      projectDesc: "Feb 2025 - Mar 2025 | HTML, CSS, JavaScript, PHP",
      projectDescBullets: [
        "Designed and developed a responsive e-commerce furniture website using HTML, CSS, JavaScript, and PHP.",
        "Integrated PHP for backend processing to collect and manage client details and shopping items, ensuring secure data handling.",
        "Delivered a fully functional platform that improved client data collection efficiency by 50% and enhanced overall user satisfaction by 85%."
      ],
      footerLink: [
        {
          name: "Source Code",
          url: "https://github.com/harsh705266"
        }
      ],
      image: furnitureImage
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements 🏆 "),
  subtitle:
    "Achievements, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "120+ LeetCode Problems",
      subtitle: "Solved 120+ LeetCode problems improving problem-solving skills",
      image: "https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png",
      imageAlt: "LeetCode Achievement Logo",
      footerLink: []
    },
    {
      title: "5-Star C++ on HackerRank",
      subtitle: "Attained 5-Star excellence in C++ on Hacker Rank",
      image: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png",
      imageAlt: "HackerRank Achievement Logo",
      footerLink: []
    },
    {
      title: "Hackathon Participant",
      subtitle: "Participated in a Hackathon, enhancing problem-solving skills and teamwork under time constraint",
      image: hackathonLogo,
      imageAlt: "Hackathon Logo",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

const certificationSection = {
  title: "Certifications 📜",
  subtitle: "My Professional Certifications and Qualifications",
  certifications: [
    {
      title: "Cloud Computing | NPTEL (Feb 2025)",
      link: "https://drive.google.com/file/d/1B9Z1aDyjNymq-F1EcwFc2jcd7lrReMb-/view?usp=drive_link"
    },
    {
      title: "Programming with Python | Simplilearn (Feb 2024)",
      link: "https://drive.google.com/file/d/1FPpiCPy8GvFEq7JTK6ztts7ufGcenIOK/view?usp=drive_link"
    },
    {
      title: "CPP | Code Sprint (Mar 2023)",
      link: "https://drive.google.com/file/d/1W4uW79wg2cP9LsQ-ZcMfpTObGkX7oIQ_/view?usp=drive_link"
    },
    {
      title: "Responsive Web Design | FreeCodeCamp (Sep 2023)",
      link: "https://drive.google.com/file/d/1FPpiCPy8GvFEq7JTK6ztts7ufGcenIOK/view?usp=drive_link"
    },
    {
      title: "ChatGPT-4 Prompt Engineering: ChatGPT, Generative AI & LLM | Infosys Springboard (Sep 2025)",
      link: "https://drive.google.com/file/d/1qhShtwoN7p0o-kfYzs4fy8o714WmIAe3/view?usp=drive_link"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};




// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "7052668788",
  email_address: "hrai7052@gmail.com"
};

const blogSection = { display: false, displayMediumBlogs: "false", blogs: [] };
const talkSection = { display: false, talks: [] };
const podcastSection = { display: false, podcast: [] };
const twitterDetails = { display: false, userName: "" };

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  certificationSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
