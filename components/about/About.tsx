import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa6";
import { LuWebhook } from "react-icons/lu";
import {
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { Timeline, type TimelineEntry } from "@/components/about/Timeline";
import { profile } from "@/content/profile";

const skillMeta: Record<string, { Icon: IconType; className: string }> = {
  React: { Icon: SiReact, className: "skill-icon--react" },
  "Next.js": { Icon: SiNextdotjs, className: "skill-icon--nextjs" },
  TypeScript: { Icon: SiTypescript, className: "skill-icon--typescript" },
  JavaScript: { Icon: SiJavascript, className: "skill-icon--javascript" },
  HTML: { Icon: SiHtml5, className: "skill-icon--html" },
  CSS: { Icon: SiCss, className: "skill-icon--css" },
  "Tailwind CSS": { Icon: SiTailwindcss, className: "skill-icon--tailwind" },
  "Node.js": { Icon: SiNodedotjs, className: "skill-icon--nodejs" },
  Express: { Icon: SiExpress, className: "skill-icon--express" },
  "REST APIs": { Icon: LuWebhook, className: "skill-icon--rest" },
  "JWT authentication": { Icon: SiJsonwebtokens, className: "skill-icon--jwt" },
  PostgreSQL: { Icon: SiPostgresql, className: "skill-icon--postgresql" },
  MongoDB: { Icon: SiMongodb, className: "skill-icon--mongodb" },
  Mongoose: { Icon: SiMongoose, className: "skill-icon--mongoose" },
  "AWS (EC2, S3)": { Icon: FaAws, className: "skill-icon--aws" },
  Git: { Icon: SiGit, className: "skill-icon--git" },
  GitHub: { Icon: SiGithub, className: "skill-icon--github" },
  Postman: { Icon: SiPostman, className: "skill-icon--postman" },
};

function buildTimeline(): TimelineEntry[] {
  const [latestJob, internJob] = profile.experience;
  const [mca, bca] = profile.education;

  return [
    {
      kind: "Experience",
      period: latestJob.period,
      title: latestJob.role,
      subtitle: latestJob.company,
      points: latestJob.points,
    },
    {
      kind: "Education",
      period: mca.period,
      title: mca.degree,
      subtitle: mca.institution,
    },
    {
      kind: "Experience",
      period: internJob.period,
      title: internJob.role,
      subtitle: internJob.company,
      points: internJob.points,
    },
    {
      kind: "Education",
      period: bca.period,
      title: bca.degree,
      subtitle: bca.institution,
    },
  ];
}

export function About() {
  const timelineItems = buildTimeline();

  return (
    <section id="about" aria-labelledby="about-heading" className="bg-surface">
      <div className="page-container py-section">
        <div>
          <h2 id="about-heading" className="text-eyebrow text-muted">
            About
          </h2>
          <p className="mt-5 max-w-[38ch] text-balance text-lead font-semibold text-foreground md:mt-6">
            {profile.about}
          </p>
        </div>

        <div className="mt-16 border-t border-line-soft pt-12 md:mt-20 md:pt-16">
          <h3 className="text-eyebrow text-muted">
            Experience and education
          </h3>
          <div className="mt-8 md:mt-10">
            <Timeline items={timelineItems} />
          </div>
        </div>

        <div className="mt-16 border-t border-line-soft pt-12 md:mt-20 md:pt-16">
          <h3 className="text-eyebrow text-muted">Skills</h3>
          <div className="mt-8 grid gap-10 md:mt-10 md:grid-cols-2 md:gap-x-12 md:gap-y-12">
            {profile.skills.map((group) => {
              const items = group.items
                .split(/,(?![^(]*\))/)
                .map((s) => s.trim())
                .filter(Boolean);

              return (
                <div key={group.label}>
                  <h4 className="text-body font-semibold text-foreground">
                    {group.label}
                  </h4>
                  <ul role="list" className="mt-4 flex flex-wrap gap-3">
                    {items.map((skill) => {
                      const meta = skillMeta[skill];
                      const Icon = meta?.Icon ?? LuWebhook;
                      const iconClass = meta?.className ?? "skill-icon--rest";

                      return (
                        <li
                          key={skill}
                          className="inline-flex items-center gap-2.5 rounded-full border border-line-soft bg-background px-3.5 py-2 text-base font-medium text-foreground"
                        >
                          <Icon
                            aria-hidden="true"
                            focusable="false"
                            size={18}
                            className={`shrink-0 ${iconClass}`}
                          />
                          <span>{skill}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
