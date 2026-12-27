/**
 * All portfolio content lives in this file.
 * Edit the text here; the components read from `profile`.
 *
 * Rules kept from the brief:
 * - Only facts from the brief. Do not add numbers, clients or testimonials.
 * - Screenshot files are looked up in /public/projects/<project-slug>/.
 *   `1.png` is the main image (scroll-animated); `2.png` and `3.png` are
 *   smaller images with captions. Missing files are skipped automatically.
 */

export const profile = {
  name: "Harsh Jora",
  role: "Junior Full Stack Developer",
  location: "Ahmedabad, Gujarat",
  email: "harshjora2004@gmail.com",

  links: {
    github: "https://github.com/Jora-Harsh",
    linkedin: "https://www.linkedin.com/in/harsh-jora-6b05b62a5",
    resume: "/Harsh_Resume.pdf",
  },

  nav: [
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    line: "I build full-stack web applications with React, Next.js and Node.js.",
    actions: {
      viewProjects: "View projects",
      downloadResume: "Download resume",
    },
    tech: ["React", "Next.js", "TypeScript", "Node.js", "MongoDB"] as const,
  },

  about:
    "I'm a Junior Full Stack Developer at TheLineTech, working on production applications across React.js and Node.js. I build UI features, integrate REST APIs, work on database-driven features and fix application issues. I also build and deploy my own full-stack projects.",

  projects: [
    {
      slug: "quickshow",
      name: "QuickShow",
      summary: "Movie ticket booking platform",
      features: [
        "Seat selection, Stripe Checkout payments, email verification",
        "Cookie-based JWT authentication",
        "TMDb API with fallback handling",
        "Admin dashboard to manage shows and export Excel and PDF reports",
      ],
      tech: ["React", "Node.js", "Express", "MongoDB"],
      liveUrl: "https://quickshow-client-fawn-three.vercel.app/",
      screenshots: [
        {
          file: "1.png",
          caption: "Home page with the featured movie banner and search.",
          alt: "QuickShow home page with the Black Panther banner, top navigation, a movie search bar and a Login button.",
        },
        {
          file: "2.png",
          caption:
            "Admin dashboard with booking totals, active shows and report downloads.",
          alt: "QuickShow admin dashboard showing total bookings, revenue, active shows, users, two movie cards and Download Excel and Download PDF buttons.",
        },
        {
          file: "3.png",
          caption: "Seat selection with showtimes and checkout.",
          alt: "QuickShow seat selection page with an 11:00 PM showtime, a grid of seats and a Proceed to Checkout button.",
        },
      ],
    },
    {
      slug: "ems",
      name: "Employee Management System",
      summary: "Role-based HR dashboard",
      features: [
        "Separate admin and employee dashboards",
        "Attendance tracking and payslip generation",
        "Automated attendance and leave notifications (Inngest, Nodemailer)",
      ],
      tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
      liveUrl: "https://ems-full-stack-client.vercel.app/",
      screenshots: [
        {
          file: "1.png",
          caption: "Entry screen to choose the admin or employee portal.",
          alt: "Employee Management System welcome screen with Admin Portal and Employee Portal options.",
        },
        {
          file: "2.png",
          caption:
            "Admin dashboard with employee, attendance and leave summaries.",
          alt: "Admin dashboard with cards for total employees, departments, today's attendance and pending leaves, next to the admin navigation menu.",
        },
        {
          file: "3.png",
          caption:
            "Employee dashboard with attendance, leave balance and latest payslip.",
          alt: "Employee dashboard showing days present, pending leaves, latest payslip and buttons to mark attendance or apply for leave.",
        },
      ],
    },
    {
      slug: "mystery",
      name: "Mystery Message",
      summary: "Anonymous messaging platform",
      features: [
        "Built with Next.js and TypeScript",
        "Previously deployed on AWS EC2 with automatic deployment from GitHub; now hosted on Vercel",
      ],
      tech: ["Next.js", "TypeScript"],
      liveUrl: "https://surprise-messages.vercel.app/",
      screenshots: [
        {
          file: "1.png",
          caption:
            "Inbox with profile link sharing, message toggle and received messages.",
          alt: "Mystery Message inbox for Harsh showing Copy profile link and Refresh messages buttons, an Accept messages toggle, and five received message cards under Your messages.",
        },
        {
          file: "2.png",
          caption: "Public profile page for sending an anonymous message.",
          alt: 'Public profile page for Harsh headed "Public Profile Link", with a Copy link button, a message box, a Send it button and suggested message prompts.',
        },
        {
          file: "3.png",
          caption: "Sign-in page for returning users.",
          alt: 'Sign-in page headed "Welcome Back to True Feedback", with email or username and password fields, a Sign In button and a Sign up link.',
        },
      ],
    },
  ],

  experience: [
    {
      role: "Junior Full Stack Developer",
      company: "TheLineTech",
      period: "January 2026 – Present",
      points: [
        "Build and maintain frontend and backend features for production applications",
        "Build interfaces in React and TypeScript; integrate Node.js and Express REST APIs",
        "Work with databases, AWS EC2 and S3",
        "Test with Postman and collaborate through Git and GitHub",
      ],
    },
    {
      role: "Web Development Intern",
      company: "Infolabz IT Services Pvt. Ltd.",
      period: "June 2023 – April 2024",
      points: [
        "Built responsive web pages with HTML, CSS, JavaScript and Bootstrap",
      ],
    },
  ],

  education: [
    {
      degree: "MCA",
      institution: "LJ University",
      period: "2024 – 2026",
    },
    {
      degree: "BCA",
      institution: "Lokmanya College",
      period: "2021 – 2024",
    },
  ],

  skills: [
    {
      label: "Frontend",
      items: "React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS",
    },
    {
      label: "Backend",
      items: "Node.js, Express, REST APIs, JWT authentication",
    },
    {
      label: "Data",
      items: "PostgreSQL, MongoDB, Mongoose",
    },
    {
      label: "Cloud and tools",
      items: "AWS (EC2, S3), Git, GitHub, Postman",
    },
  ],

  contact: {
    line: "Have a role or project in mind? Email is the best way to reach me.",
    copy: {
      idle: "Copy email",
      copied: "Copied",
      failed: "Copy failed",
      copiedStatus: "Email address copied to clipboard.",
      errorStatus: "Could not copy the email address.",
    },
    links: {
      linkedin: "LinkedIn",
      github: "GitHub",
    },
  },
} as const;

export type Profile = typeof profile;
export type Project = (typeof profile.projects)[number];
export type ProjectScreenshot = Project["screenshots"][number];
