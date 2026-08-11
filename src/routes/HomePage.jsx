import { Link } from "react-router-dom";
import { profile } from "../data/profile.js";
import { projects } from "../data/projects.js";
import { certifications, education } from "../data/credentials.js";
import { asset } from "../lib/asset.js";
import ProjectCard from "../ui/ProjectCard.jsx";
import ExperienceSection from "../ui/ExperienceSection.jsx";

function CredentialsSection() {
  return (
    <section className="py-12" id="credentials">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <div className="text-xs font-semibold tracking-widest text-zinc-500">CREDENTIALS</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900">
            Education & certifications
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-zinc-700">
          A foundation in scalable ML systems, search, retrieval, and applied AI.
        </p>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-xs font-semibold tracking-widest text-zinc-500">EDUCATION</div>
          <h3 className="mt-3 text-lg font-semibold tracking-tight">{education.degree}</h3>
          <p className="mt-1 text-sm text-zinc-700">{education.school}</p>
          <p className="mt-1 text-sm text-zinc-500">{education.detail}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {education.focus.map((item) => (
              <span key={item} className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs text-zinc-700">
                {item}
              </span>
            ))}
          </div>
          <div className="mt-6 border-t border-zinc-200 pt-5 text-sm leading-relaxed text-zinc-700">
            <div className="text-xs font-semibold tracking-widest text-zinc-500">COMMUNITY & LEADERSHIP</div>
            <ul className="mt-3 space-y-2">
              <li>Member of the Pace Data Science Society and tutor for data science students.</li>
              <li>
                Hosted <a className="font-semibold underline underline-offset-4" href="https://www.linkedin.com/in/cpeterson42/" target="_blank" rel="noreferrer">Carl Peterson</a> and <a className="font-semibold underline underline-offset-4" href="https://www.linkedin.com/in/brian-model/" target="_blank" rel="noreferrer">Brian Model</a> of <a className="font-semibold underline underline-offset-4" href="https://www.linkedin.com/company/thundercompute/" target="_blank" rel="noreferrer">Thunder Compute</a> at the <a className="font-semibold underline underline-offset-4" href="https://www.linkedin.com/company/pace-data-science-club/" target="_blank" rel="noreferrer">Pace Data Science Club</a>, where 75+ deep-learning enthusiasts learned approaches to reduce GPU costs and environmental impact.
              </li>
              <li>
                Event organized with support from <a className="font-semibold underline underline-offset-4" href="https://www.linkedin.com/in/darshjoshi/" target="_blank" rel="noreferrer">Darsh Joshi</a>.
              </li>
            </ul>
          </div>
        </article>

        <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-xs font-semibold tracking-widest text-zinc-500">CERTIFICATIONS</div>
          {certifications.length ? (
            <ul className="mt-4 space-y-3">
              {certifications.map((certificate) => (
                <li key={`${certificate.issuer}-${certificate.title}`}>
                  <div className="font-semibold text-zinc-900">{certificate.title}</div>
                  <div className="text-sm text-zinc-600">
                    {certificate.issuer}{certificate.year ? ` · ${certificate.year}` : ""}
                    {certificate.credentialId ? ` · ID: ${certificate.credentialId}` : ""}
                  </div>
                  {certificate.url ? (
                    <a className="mt-1 inline-block text-xs font-semibold text-zinc-900 underline underline-offset-4" href={certificate.url} target="_blank" rel="noreferrer">
                      View credential ↗
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">
              Verified certification details will be added here.
            </p>
          )}
        </article>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div>
      <section className="dashboard-hero">
        <div className="dashboard-intro dashboard-tile">
          <h1>Building end-to-end AI systems - from RAG pipelines and LLMs to production products.</h1>
          <p>{profile.heroBlurb}</p>
          <div className="dashboard-actions">
            <Link to="/projects">Explore work <span>→</span></Link>
            <a href={asset(profile.links.resumePdf)}>Resume</a>
          </div>
        </div>

        <div className="dashboard-image dashboard-tile">
            <img
              src={asset("/hero/nyc.jpg")}
              alt="New York City skyline"
              className="hero-bg"
              loading="eager"
            />
            <div className="image-caption">{profile.location}</div>
        </div>

        <div className="dashboard-focus dashboard-tile">
          <div className="tile-label">CURRENT FOCUS</div>
          <p>RAG pipelines, NLP, LLMs, and production-ready cloud infrastructure.</p>
          <div className="focus-tags">
            {["RAG pipelines", "NLP", "LLMs", "AWS", "Bedrock", "OpenSearch", "Docker", "CI/CD"].map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>

        <div className="dashboard-links dashboard-tile">
          <div className="tile-label">ELSEWHERE</div>
          <div>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
            <a href="https://medium.com/@fahad.biz1997" target="_blank" rel="noreferrer">Medium <span>↗</span></a>
          </div>
        </div>
      </section>

      <ExperienceSection limit={null} showTools={false} showCta={false} />
      <CredentialsSection />

      <section className="py-12" id="projects">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="text-xs font-semibold tracking-widest text-zinc-500">PORTFOLIO</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900">Projects</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-700">
              Applied AI, retrieval systems, and deep-learning work in one place.
            </p>
          </div>
          <Link to="/projects" className="inline-flex w-fit rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-zinc-50">
            Browse project details →
          </Link>
        </div>

        <div className="mt-8 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
