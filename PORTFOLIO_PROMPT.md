# Portfolio website brief: Harsh Jora

You are a senior product designer and front-end engineer. Build my personal portfolio website. Read this whole file before writing any code. Work in the phases listed at the end and stop after each phase so I can review.

## Goal
A recruiter or engineering lead should understand within 10 seconds who I am and what I build, see my projects, and be able to contact me. The site should feel calm, clear and crafted, in the spirit of Apple's product pages: large type, generous space, one idea per screen. Take inspiration from that approach, but do not copy Apple's layouts or assets.

## Stack
- Next.js (latest stable, App Router) with TypeScript
- Tailwind CSS
- Motion (the `motion` package) for animation
- Contact: direct links only — the email as a `mailto:` link, a "Copy email" button that changes to "Copied", and LinkedIn and GitHub links. No contact form, API route, database or email-sending service.
- Deploy on Vercel (free plan)
- Use only free tools and services. Add no other library without asking me.
- No private secrets are needed. The only environment variable is `NEXT_PUBLIC_SITE_URL` (public site URL for metadata). List it in `.env.example` with an empty value, and keep any local copy in `.env.local`.

## Content (use only this; never invent facts, numbers, clients or testimonials)
Keep all content in one file, `content/profile.ts`, so I can edit it easily.

**Name:** Harsh Jora
**Role:** Junior Full Stack Developer
**Location:** Ahmedabad, Gujarat
**Email:** harshjora2004@gmail.com
**LinkedIn:** https://www.linkedin.com/in/harsh-jora-6b05b62a5
**GitHub:** https://github.com/Jora-Harsh
**Resume:** `/public/Harsh_Resume.pdf` (download button; I will add the file)

**Hero line:** I build full-stack web applications with React, Next.js and Node.js.

**About:** I'm a Junior Full Stack Developer at TheLineTech, working on production applications across React.js and Node.js. I build UI features, integrate REST APIs, work on database-driven features and fix application issues. I also build and deploy my own full-stack projects.

### Projects (in this order)
1. **QuickShow**, a movie ticket booking platform
   - Seat selection, Stripe Checkout payments, email verification
   - Cookie-based JWT authentication
   - TMDb API with fallback handling
   - Admin dashboard to manage shows and export Excel and PDF reports
   - Tech: React, Node.js, Express, MongoDB
   - Live: https://quickshow-client-fawn-three.vercel.app/
2. **Employee Management System**, a role-based HR dashboard
   - Separate admin and employee dashboards
   - Attendance tracking and payslip generation
   - Automated attendance and leave notifications (Inngest, Nodemailer)
   - Tech: React, Node.js, Express, MongoDB, JWT
   - Live: https://ems-full-stack-client.vercel.app/
3. **Mystery Message**, an anonymous messaging platform
   - Built with Next.js and TypeScript
   - Previously deployed on AWS EC2 with automatic deployment from GitHub; now hosted on Vercel
   - Live: https://surprise-messages.vercel.app/

### Experience
- **Junior Full Stack Developer, TheLineTech** (January 2026 to present)
  - Build and maintain frontend and backend features for production applications
  - Build interfaces in React and TypeScript; integrate Node.js and Express REST APIs
  - Work with databases, AWS EC2 and S3
  - Test with Postman and collaborate through Git and GitHub
- **Web Development Intern, Infolabz IT Services Pvt. Ltd.** (June 2023 to April 2024)
  - Built responsive web pages with HTML, CSS, JavaScript and Bootstrap

### Education
- MCA, LJ University (2024 to 2026)
- BCA, Lokmanya College (2021 to 2024)

### Skills
- Frontend: React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS
- Backend: Node.js, Express, REST APIs, JWT authentication
- Data: PostgreSQL, MongoDB, Mongoose
- Cloud and tools: AWS (EC2, S3), Git, GitHub, Postman

## Page structure (one page, only these)
1. **Hero:** name, hero line, two buttons ("View projects", "Download resume")
2. **Projects:** the main part of the site, one large showcase per project
3. **About and experience:** short About text, a simple timeline including education, and skills as four plain lines
4. **Contact:** a short line, the email as a `mailto:` link, a "Copy email" button that changes to "Copied", and LinkedIn and GitHub links

A small sticky navigation bar and a one-line footer. No other sections.

## Design system
- Colors: background `#FFFFFF`, alternate surface `#F5F5F7`, text `#1D1D1F`, secondary text `#6E6E73`, accent `#0066CC` (links and buttons only). Add a matching dark mode that follows the system setting.
- Font: Instrument Sans through `next/font`. Headlines large and tight (`clamp()` sizes); body 17 to 19px; lines under 70 characters.
- Spacing: an 8px scale with plenty of space between sections.
- Left-align text. Let the project screenshots carry the visual interest.
- Screenshots: each project has up to 3 images in `/public/projects/<project>/`, where `<project>` is `quickshow`, `ems` or `mystery`. `1.png` is the main image and drives the scroll animation. `2.png` and `3.png` (for example, the admin side) appear smaller below it, each with a short caption, without animation. Show only the files that exist; if `1.png` is missing, show a plain labelled placeholder. Never crop important parts of a screenshot.

## Animation
One signature moment, everything else quiet.
- **Signature:** as each project scrolls into view, its screenshot starts slightly tilted and small, then flattens and grows to full width, tied to scroll position. The project details appear beside or below it.
- **Hero:** one short entrance on first load, under 1 second.
- **Interactions:** subtle press and hover feedback on buttons; the "Copy email" button changes its label to "Copied" after copying and returns to "Copy email" after a short pause.
- Animate only `transform` and `opacity`. Respect `prefers-reduced-motion`. On phones, use a simpler scale effect with no tilt.

## Do not include
- Gradient blobs, glowing effects, glassmorphism cards, particle backgrounds, 3D globes
- Typing-effect headlines, custom cursors, loading screens, scroll hijacking
- Skill percentage bars, logo walls, "years of experience" counters, testimonials, blog, services section
- A grid of identical rounded cards, emoji as icons, fade-up on every element
- Buzzwords such as "passionate", "innovative" or "crafting digital experiences"
- Phone number or CGPA

## Quality bar
- Works well at 375px, 768px and 1440px wide, with no horizontal scroll
- Keyboard accessible, visible focus, good color contrast, alt text
- Page title, description, Open Graph tags and favicon
- Contact: the "Copy email" button copies the address to the clipboard (with a fallback when the Clipboard API is unavailable) and announces the copied or failed result; LinkedIn and GitHub open safely in a new tab with an accessible note
- Aim for Lighthouse scores of 90+ in all categories
- `npm run build` must pass with no errors

## Phases (stop after each one)
1. Propose the folder structure and a short layout sketch. Write no code yet.
2. Project setup, design tokens, `content/profile.ts`, navigation and hero.
3. Projects section with the scroll animation.
4. About, experience and footer.
5. Contact section: short line, `mailto:` email link, "Copy email" button, LinkedIn and GitHub links (no form, API route, database or email service), plus removal of the unused form packages and environment entries.
6. Responsive, accessibility and performance fixes. Then give me the Vercel deployment steps.

After each phase, tell me what you changed and how to test it.
