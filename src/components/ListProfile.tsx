import { useEffect, useState } from "react";
import { background, languages, levels, skillGroups, skills, vault } from "../data/profile";
import { ScrambleText } from "./ScrambleText";

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

/** The stack as CV rows: a group label, then its tools with their logos. */
export function SkillGrid() {
  return (
    <section className="list-group list-skills" aria-labelledby="list-skills">
      <h2 id="list-skills">Stack<span>{skills.length}</span></h2>
      <dl>
        {skillGroups.map((group) => (
          <div key={group} className="skill-row">
            <dt>{group}</dt>
            <dd>
              <ul>
                {skills.filter((skill) => skill.group === group).map((skill) => {
                  // Wordmarks sit lower so they weigh the same as the square marks.
                  const height = skill.ratio >= 1.8 ? 13 : 18;
                  return (
                    <li key={skill.name} className="skill">
                      <img className={skill.ink ? "is-ink" : undefined} src={skill.icon} alt="" height={height} width={Math.round(skill.ratio * height)} />
                      <span translate="no">{skill.name}</span>
                    </li>
                  );
                })}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Work and studies in one short block, so nobody has to leave for the CV. */
export function BackgroundList() {
  return (
    <section className="list-group list-background" aria-labelledby="list-background">
      <h2 id="list-background">Background<span>{background.length}</span></h2>
      <ul>
        {background.map((entry) => (
          <li key={entry.title}>
            <span className="list-title">{entry.title}</span>
            <span className="list-kind">{entry.place}</span>
            <span className="list-year">{entry.years}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function LanguageList() {
  return (
    <section className="list-group list-languages" aria-labelledby="list-languages">
      <h2 id="list-languages">Languages<span>{languages.length}</span></h2>
      <ul>
        {languages.map((language) => {
          const filled = language.level === "Native" ? levels.length : levels.indexOf(language.level) + 1;
          return (
            <li key={language.name}>
              <span className="list-title" lang={language.code} translate="no">{language.greeting}</span>
              <span className="list-kind">{language.name}</span>
              <span className="lang-meter" aria-hidden="true">
                {levels.map((level, index) => <span key={level} className={index < filled ? "is-on" : undefined} />)}
              </span>
              <span className="list-year">{language.level}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Cheli Vault as a padlock: on hover or focus it unlocks, the name re-scrambles and a lime band fills the row. */
export function VaultRow() {
  const reducedMotion = useReducedMotion();
  const [opens, setOpens] = useState(0);
  const open = () => setOpens((value) => value + 1);

  return (
    <section className="list-group list-vault" aria-labelledby="list-vault">
      <h2 id="list-vault">Library</h2>
      <a
        className="vault-row"
        href={vault.href}
        target="_blank"
        rel="noreferrer"
        // The scrambled name is hidden from screen readers, so the link carries its own name.
        aria-label={`${vault.title}: ${vault.description} Opens in a new tab.`}
        onPointerEnter={open}
        onFocus={open}
      >
        <span className="list-title vault-title" translate="no">
          <svg className="vault-lock" viewBox="0 0 32 40" aria-hidden="true">
            <path className="vault-shackle" d="M9 18v-7a7 7 0 0 1 14 0v7" />
            <rect x="4" y="18" width="24" height="18" rx="2" />
            <circle cx="16" cy="26" r="2.4" />
            <path d="M16 28v3.5" />
          </svg>
          {reducedMotion
            ? vault.title
            : <ScrambleText key={opens} text={vault.title} startDelayMs={0} letterDelayMs={35} scrambleColors={false} />}
        </span>
        <span className="list-kind vault-description">{vault.description}</span>
        <span className="list-year">{vault.cta}<span aria-hidden="true"> ↗</span></span>
      </a>
    </section>
  );
}
