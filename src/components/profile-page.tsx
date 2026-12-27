import { CONTENT } from "@/content";
import { PROFILE, STACK_ITEMS, repoUrl } from "@/content/profile";
import { STACK_LAYERS, type Lang } from "@/content/types";
import { buildStructuredData } from "@/lib/seo";
import { CountryPicker } from "./country-picker";
import { HarnessPicker } from "./harness-picker";
import { SiteHeader } from "./site-header";
import { Stage } from "./stage";

export function ProfilePage({ lang }: { lang: Lang }) {
  const { hero, nav, career, crossborder, payments, stack, ai, projects, contact, otherLang } = CONTENT[lang];
  const entries = career.entries.filter((entry) => !entry.pending || process.env.NODE_ENV === "development");
  const structuredData = JSON.stringify(buildStructuredData(lang)).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      <Stage />
      <SiteHeader nav={nav} otherLang={otherLang} otherLangCode={lang === "es" ? "en" : "es"} />
      <main>
        <section className="scene hero" id="home" data-scene>
          <div className="copy">
            <h1>{hero.title}</h1>
            <div>
              <p>{hero.intro}</p>
              <div className="actions">
                <a className="button" href={PROFILE.linkedin}>
                  {hero.write}
                </a>
                <a href="#career">{nav.career}</a>
              </div>
            </div>
          </div>
        </section>

        <section className="scene career" id="career" data-scene>
          <div className="copy">
            <div className="bio">
              <h2>{career.title}</h2>
              <p>{career.about}</p>
            </div>
            <ol className="jobs">
              {entries.map((entry) => (
                <li key={entry.title} className={entry.pending ? "pending" : undefined}>
                  <span className="when">{entry.when}</span>
                  <h3>{entry.title}</h3>
                  <p>{entry.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="scene" data-scene>
          <div className="copy">
            <h2>{crossborder.title}</h2>
            <p>{crossborder.text}</p>
            <CountryPicker content={crossborder} />
          </div>
        </section>

        <section className="scene right" data-scene>
          <div className="copy">
            <h2>{payments.title}</h2>
            <ul className="payments">
              {payments.items.map((item) => (
                <li key={item.name}>
                  {item.name}
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="scene stack" data-scene>
          <div className="copy">
            <h2>{stack.title}</h2>
            <p>{stack.text}</p>
            <ul className="labels">
              {STACK_LAYERS.map((layer) => (
                <li key={layer}>
                  <h3>{stack.layers[layer]}</h3>
                  <span>{STACK_ITEMS[layer].join(", ")}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="scene right harness" id="ai" data-scene>
          <div className="copy">
            <h2>{ai.title}</h2>
            <p>{ai.text}</p>
            <HarnessPicker label={ai.choose} parts={ai.parts} />
            <a href={repoUrl("pr-review-skill")}>{ai.proof}</a>
          </div>
        </section>

        <section className="projects" id="projects" data-cover>
          <h2>{projects.title}</h2>
          <ul>
            {projects.items.map((project) => (
              <li key={project.name}>
                <a href={repoUrl(project.name)}>
                  <span>{project.language}</span>
                  <h3>{project.name}</h3>
                  <p>{project.text}</p>
                </a>
              </li>
            ))}
          </ul>
          <a className="all" href={`${PROFILE.github}?tab=repositories`}>
            {projects.all}
          </a>
        </section>

        <section className="scene" id="contact" data-scene>
          <div className="copy">
            <h2>{contact.title}</h2>
            <p>{contact.text}</p>
            <div className="links">
              <a href={PROFILE.linkedin} rel="me">
                LinkedIn
              </a>
              <a href={PROFILE.github} rel="me">
                GitHub
              </a>
              <a href={PROFILE.x} rel="me">
                X
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
