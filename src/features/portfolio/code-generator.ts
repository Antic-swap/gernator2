import type { PortfolioData, SocialLink } from "./types";

function socialIcon(platform: SocialLink["platform"]): string {
  const icons: Record<SocialLink["platform"], string> = {
    github: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
    twitter: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.258 5.63 5.906-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    linkedin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    website: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    farcaster: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M18.24.24H5.76A5.76 5.76 0 0 0 0 6v12a5.76 5.76 0 0 0 5.76 5.76h12.48A5.76 5.76 0 0 0 24 18V6A5.76 5.76 0 0 0 18.24.24zm.816 17.166h-1.68v-5.25a2.154 2.154 0 0 0-2.154-2.154 2.154 2.154 0 0 0-2.154 2.154v5.25h-1.68V9.234H12.9v.826a3.648 3.648 0 0 1 2.322-.826 3.834 3.834 0 0 1 3.834 3.834v4.338zM9.402 9.234H7.722v8.172h1.68V9.234zm-.84-3.024a1.008 1.008 0 1 0 0 2.016 1.008 1.008 0 0 0 0-2.016z"/></svg>`,
  };
  return icons[platform] ?? "";
}

export function generatePortfolioHTML(data: PortfolioData): string {
  const { name, title, bio, avatarUrl, skills, projects, socials, accentColor } = data;

  const skillsHtml = skills.length
    ? skills
        .map(
          (s) =>
            `<span class="skill-tag">${s}</span>`
        )
        .join("")
    : "";

  const projectsHtml = projects.length
    ? projects
        .map(
          (p) =>
            `<div class="project-card">
          <div class="project-header">
            <h3 class="project-title">${p.title}</h3>
            ${p.url ? `<a href="${p.url}" target="_blank" class="project-link">↗</a>` : ""}
          </div>
          <p class="project-desc">${p.description}</p>
          ${
            p.tags.length
              ? `<div class="project-tags">${p.tags.map((t) => `<span class="project-tag">${t}</span>`).join("")}</div>`
              : ""
          }
        </div>`
        )
        .join("")
    : "";

  const socialsHtml = socials.length
    ? socials
        .map(
          (s) =>
            `<a href="${s.url}" target="_blank" class="social-link" title="${s.platform}">${socialIcon(s.platform)}</a>`
        )
        .join("")
    : "";

  const avatarSection = avatarUrl
    ? `<img src="${avatarUrl}" alt="${name}" class="avatar" />`
    : `<div class="avatar-placeholder">${name ? name[0].toUpperCase() : "?"}</div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${name || "My Portfolio"}</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root { --accent: ${accentColor}; }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #0a0a0f;
      color: #e2e8f0;
      min-height: 100vh;
      line-height: 1.6;
    }

    .container { max-width: 800px; margin: 0 auto; padding: 2rem 1.5rem; }

    /* Hero */
    .hero {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 4rem 0 3rem;
      gap: 1.5rem;
    }

    .avatar {
      width: 100px; height: 100px;
      border-radius: 50%;
      border: 3px solid var(--accent);
      object-fit: cover;
    }

    .avatar-placeholder {
      width: 100px; height: 100px;
      border-radius: 50%;
      border: 3px solid var(--accent);
      background: #1a1a2e;
      display: flex; align-items: center; justify-content: center;
      font-size: 2.5rem; font-weight: 700; color: var(--accent);
    }

    .hero h1 { font-size: 2.2rem; font-weight: 800; color: #fff; }
    .hero .title { font-size: 1.1rem; color: var(--accent); font-weight: 600; }
    .hero .bio { color: #94a3b8; max-width: 540px; font-size: 1rem; }

    .socials { display: flex; gap: 1rem; align-items: center; justify-content: center; }
    .social-link {
      color: #64748b; transition: color 0.2s;
      display: flex; align-items: center;
    }
    .social-link:hover { color: var(--accent); }

    /* Sections */
    section { margin-bottom: 3rem; }
    section h2 {
      font-size: 1.3rem; font-weight: 700; color: #fff;
      margin-bottom: 1.25rem;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid var(--accent);
      display: inline-block;
    }

    /* Skills */
    .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .skill-tag {
      background: #1a1a2e; border: 1px solid #2d2d4e;
      color: #c4b5fd; border-radius: 6px;
      padding: 0.3rem 0.75rem; font-size: 0.85rem; font-weight: 500;
    }

    /* Projects */
    .projects-grid { display: grid; gap: 1rem; }
    @media(min-width: 600px) { .projects-grid { grid-template-columns: 1fr 1fr; } }

    .project-card {
      background: #111120;
      border: 1px solid #2d2d4e;
      border-radius: 12px;
      padding: 1.25rem;
      transition: border-color 0.2s, transform 0.2s;
    }
    .project-card:hover { border-color: var(--accent); transform: translateY(-2px); }

    .project-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem; }
    .project-title { font-weight: 700; color: #fff; font-size: 1rem; }
    .project-link {
      color: var(--accent); text-decoration: none;
      font-weight: 700; font-size: 1.1rem;
    }
    .project-desc { color: #94a3b8; font-size: 0.9rem; margin-bottom: 0.75rem; }
    .project-tags { display: flex; flex-wrap: wrap; gap: 0.4rem; }
    .project-tag {
      background: rgba(124,58,237,0.15);
      color: var(--accent);
      border-radius: 4px; padding: 0.15rem 0.5rem;
      font-size: 0.78rem; font-weight: 500;
    }

    /* Footer */
    footer {
      text-align: center; padding: 2rem 0;
      color: #334155; font-size: 0.8rem;
      border-top: 1px solid #1e2030;
    }
  </style>
</head>
<body>
  <div class="container">
    <header class="hero">
      ${avatarSection}
      <div>
        <h1>${name || "Your Name"}</h1>
        ${title ? `<p class="title">${title}</p>` : ""}
      </div>
      ${bio ? `<p class="bio">${bio}</p>` : ""}
      ${socialsHtml ? `<div class="socials">${socialsHtml}</div>` : ""}
    </header>

    ${
      skills.length
        ? `<section>
      <h2>Skills</h2>
      <div class="skills">${skillsHtml}</div>
    </section>`
        : ""
    }

    ${
      projects.length
        ? `<section>
      <h2>Projects</h2>
      <div class="projects-grid">${projectsHtml}</div>
    </section>`
        : ""
    }

    <footer>Built with Portfolio Studio · ${new Date().getFullYear()}</footer>
  </div>
</body>
</html>`;
}
