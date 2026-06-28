import { profile } from "../data/profile";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-12 md:py-20">
        <header className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Career OPS Portal
          </p>

          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            {profile.name}
          </h1>

          <p className="mt-4 max-w-4xl text-xl text-slate-300">
            {profile.headline}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
            <span className="rounded-full bg-slate-800 px-4 py-2">
              {profile.location}
            </span>
            <span className="rounded-full bg-slate-800 px-4 py-2">
              {profile.email}
            </span>
            <span className="rounded-full bg-slate-800 px-4 py-2">
              {profile.phone}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Contact Me
            </a>
            <a
              href="/Ranjeet_Sateli_Azure_Engineer_Resume_Updated.docx"
              className="rounded-full border border-slate-600 px-6 py-3 font-semibold text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300"
            >
              Download Resume
            </a>
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 md:col-span-2">
            <h2 className="text-2xl font-bold">Professional Summary</h2>
            <p className="mt-4 leading-8 text-slate-300">{profile.summary}</p>
          </div>
        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold">Education</h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {profile.education.map((item) => (
              <div
                key={`${item.school}-${item.program}`}
                className="rounded-2xl border border-slate-800 bg-slate-950 p-5"
              >
                <h3 className="text-lg font-bold text-slate-100">
                  {item.program}
                </h3>
                <p className="mt-2 text-slate-300">{item.school}</p>
              </div>
            ))}
          </div>
        </section>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-2xl font-bold">Certifications</h2>
            <ul className="mt-4 space-y-3 text-slate-300">
              {profile.certifications.map((cert) => (
                <li key={cert}>• {cert}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold">Target Roles</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {profile.targetRoles.map((role) => (
              <span
                key={role}
                className="rounded-full bg-cyan-400/10 px-4 py-2 text-cyan-300"
              >
                {role}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold">Core Skills</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {profile.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-slate-700 px-4 py-2 text-slate-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold">Impact Highlights</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {profile.achievements.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-slate-300"
              >
                {item}
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold">Professional Experience</h2>

          <div className="mt-6 space-y-5">
            {profile.experience.map((job) => (
              <article
                key={`${job.company}-${job.title}`}
                className="rounded-2xl border border-slate-800 bg-slate-950 p-6"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-xl font-bold">{job.title}</h3>
                    <p className="mt-1 text-cyan-300">
                      {job.company} · {job.location}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-slate-400">
                    {job.dates}
                  </p>
                </div>

                <p className="mt-4 leading-7 text-slate-300">{job.summary}</p>

                <ul className="mt-4 space-y-3 text-slate-300">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="leading-7">
                      • {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold">Selected Projects</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {profile.projects.map((project) => (
              <article
                key={project.name}
                className="rounded-2xl border border-slate-800 bg-slate-950 p-5"
              >
                <p className="text-sm font-semibold text-cyan-300">
                  {project.company}
                </p>
                <h3 className="mt-2 text-xl font-bold">{project.name}</h3>
                <p className="mt-3 leading-7 text-slate-300">
                  {project.detail}
                </p>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}        <footer className="rounded-3xl border border-cyan-400/30 bg-cyan-400/10 p-8 text-center">
          <h2 className="text-2xl font-bold">Open to Azure Infrastructure Roles</h2>
          <p className="mx-auto mt-3 max-w-3xl leading-7 text-slate-300">
            Available for Azure Engineer, Azure Administrator, Cloud Infrastructure Engineer,
            Hybrid Infrastructure Specialist, and Azure Virtual Desktop roles across cloud,
            hybrid, and Microsoft infrastructure environments.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Email Ranjeet
            </a>
            <a
              href="/Ranjeet_Sateli_Azure_Engineer_Resume_Updated.docx"
              className="rounded-full border border-cyan-400 px-6 py-3 font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
            >
              Download Resume
            </a>
          </div>
        </footer>