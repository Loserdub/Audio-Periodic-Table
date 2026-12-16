import React from 'react';

export const hub = 'https://trustnodelogic.com/';
export const sections = [
  { path: 'projects', title: 'Audio tools', detail: 'Play browser synths and samplers', url: hub + 'projects.html' },
  { path: 'music', title: 'Music', detail: 'Listen to loserdub and VISION', url: hub + 'music.html' },
  { path: 'field-notes', title: 'Field notes', detail: 'Read about AI and music provenance', url: hub + 'field-notes.html' },
  { path: 'about', title: 'About Justin Ray', detail: 'Explore the artist archive', url: hub + 'about.html' },
];

function Arrow() {
  return <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="2" fill="none" />
  </svg>;
}

// A stack of phase-shifted loops, printed into the page at build time.
function Signal() {
  return <svg className="signal" viewBox="-230 -190 460 380" aria-hidden="true" fill="none">
    <path stroke="#393831" strokeDasharray="2 5" d="M-225 0h450M0-185v370" />
    <g stroke="currentColor" strokeWidth="1.2" transform="translate(-16 -42) rotate(-26)">
      {Array.from({ length: 52 }, (_, i) => (
        <ellipse key={i} rx="144" ry="68" cx={(i - 25.5) * 2.6}
          transform={`rotate(${i * 2.45 - 62})`} />
      ))}
    </g>
    <circle r="5" fill="currentColor" />
  </svg>;
}

export default function App() {
  return <>
    <header>
      <a href={hub} className="brand"><span aria-hidden="true" />Trust Node Logic</a>
      <span className="location">East Lansing, MI</span>
    </header>
    <main>
      <section className="intro">
        <div>
          <p className="label">Justin Ray / Artist &amp; developer</p>
          <h1>JRAY</h1>
          <p className="bio">I build browser instruments at Trust Node Logic and release electronic music as loserdub and VISION.</p>
          <a className="cta" href={hub}>Visit Trust Node Logic <Arrow /></a>
        </div>
        <Signal />
      </section>
      <nav aria-label="Explore Trust Node Logic">
        {sections.map(({ path, url, title, detail }, i) => (
          <a key={path} href={url}>
            <span className="number" aria-hidden="true">0{i + 1}</span>
            <strong>{title}</strong>
            <span className="detail">{detail}</span>
            <Arrow />
          </a>
        ))}
      </nav>
    </main>
    <footer><a href={hub}>trustnodelogic.com</a><span>© Justin Ray</span></footer>
  </>;
}
