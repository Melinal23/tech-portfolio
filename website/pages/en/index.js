/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

const React = require('react');

/* ---------- Tiny pixel-art renderer (server-side SVG) ---------- */
const ART = {
  heart: [
    '.kk.kk.',
    'kpwkppk',
    'kppppPk',
    '.kpppk.',
    '..kPk..',
    '...k...',
  ],
  star: [
    '....k....',
    '...kyk...',
    'kkkkyykkk',
    '.kyywyyk.',
    '..kyyyk..',
    '.kyykyyk.',
    '.kk...kk.',
  ],
  sparkle: [
    '..k..',
    '..k..',
    'kk.kk',
    '..k..',
    '..k..',
  ],
  cloud: [
    '.....kkkk.......',
    '...kkwwwwkk.kk..',
    '..kwwwwwwwwkwwk.',
    '.kwwwwwwwwwwwwwk',
    'kwwwwwwwwwwwwwbk',
    '.kkbbbbbbbbbbbk.',
    '..kkkkkkkkkkkk..',
  ],
};
const PALETTE = {
  k: '#4a3a5c', p: '#ff8fb7', P: '#e86a98', w: '#ffffff', y: '#ffd76a',
  b: '#d9ecff', g: '#6cc58a',
};

function Pixel({art, scale = 4, className = '', colors = {}}) {
  const rows = ART[art];
  const w = Math.max(...rows.map((r) => r.length));
  const rects = [];
  rows.forEach((row, y) => {
    row.split('').forEach((c, x) => {
      const fill = colors[c] || PALETTE[c];
      if (c !== '.' && c !== ' ' && fill) {
        rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} />);
      }
    });
  });
  return (
    <svg className={`pixel ${className}`} width={w * scale} height={rows.length * scale}
      viewBox={`0 0 ${w} ${rows.length}`} shapeRendering="crispEdges" aria-hidden="true">
      {rects}
    </svg>
  );
}

const WinBar = ({title, tone = 'pink'}) => (
  <div className={`win-bar tone-${tone}`}>
    <span className="win-title">{title}</span>
    <span className="win-btns" aria-hidden="true"><i /><i /><i /></span>
  </div>
);

const TONES = ['pink', 'mint', 'lilac', 'butter', 'sky'];

class Index extends React.Component {
  render() {
    const {config: siteConfig, language = ''} = this.props;
    const {baseUrl, docsUrl} = siteConfig;
    const docsPart = `${docsUrl ? `${docsUrl}/` : ''}`;
    const langPart = `${language ? `${language}/` : ''}`;
    const docUrl = (doc) => `${baseUrl}${docsPart}${langPart}${doc}`;
    const player = siteConfig.player || {stats: []};
    const quests = siteConfig.featuredProjects || [];
    const achievements = siteConfig.achievements || [];

    return (
      <div className="cute">
        {/* ---------- Title screen ---------- */}
        <section className="sky">
          <Pixel art="cloud" scale={6} className="cloud c1" />
          <Pixel art="cloud" scale={4} className="cloud c2" />
          <Pixel art="cloud" scale={5} className="cloud c3" />
          <Pixel art="sparkle" scale={4} className="twinkle t1" colors={{k: '#ffffff'}} />
          <Pixel art="sparkle" scale={3} className="twinkle t2" colors={{k: '#ffffff'}} />
          <Pixel art="sparkle" scale={4} className="twinkle t3" colors={{k: '#fff3a8'}} />

          <div className="px win hero-win">
            <WinBar title="♥ melina.exe" tone="pink" />
            <div className="hero-body">
              <div className="portrait">
                <div className="px portrait-frame">
                  <img src={`${baseUrl}${siteConfig.profilePhoto}`} alt="Portrait of Melina Lopez" />
                </div>
                <Pixel art="heart" scale={6} className="portrait-heart" />
                <Pixel art="star" scale={4} className="portrait-star" />
              </div>

              <div className="hero-copy">
                <p className="label">✦ a wild developer appeared! ✦</p>
                <h1 className="hero-name">{siteConfig.title}</h1>
                <ul className="chips">
                  <li className="chip tone-mint">{player.className}</li>
                  <li className="chip tone-lilac">{player.guild}</li>
                  <li className="chip tone-butter">{player.origin}</li>
                </ul>

                <div className="stats">
                  {player.stats.map((s) => {
                    const filled = Math.round(s.value / 10);
                    return (
                      <div className="stat" key={s.label}>
                        <span className="stat-label">{s.label}</span>
                        <span className="stat-blocks">
                          {Array.from({length: 10}).map((_, i) => (
                            <i key={i} className={i < filled ? 'on' : ''} style={{'--i': i}} />
                          ))}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="px dialog">
              <span className="dialog-name">MELINA</span>
              <p className="typed">{siteConfig.tagline}</p>
              <span className="dialog-next" aria-hidden="true">▼</span>
            </div>

            <div className="hero-actions">
              <a className="px btn tone-pink" href={docUrl('projects')}>▶ START</a>
              <a className="px btn tone-mint" href={docUrl('about')}>✿ ABOUT ME</a>
              <a className="px btn tone-butter" href={`${baseUrl}blog`}>✎ BLOG</a>
            </div>
          </div>
          <div className="ground" aria-hidden="true" />
        </section>

        {/* ---------- Inventory ---------- */}
        <section className="section-block">
          <header className="section-head">
            <Pixel art="star" scale={4} />
            <div>
              <p className="label">inventory</p>
              <h2>My Projects</h2>
            </div>
          </header>
          <div className="quest-grid">
            {quests.map((q, i) => (
              <a className={`px win quest-card${q.featured ? ' featured' : ''}`}
                href={`${docUrl('projects')}#${q.anchor}`} key={q.anchor}>
                <WinBar title={`${String(i + 1).padStart(2, '0')} · ${q.featured ? '★ featured' : 'item'}`} tone={TONES[i % TONES.length]} />
                <div className="quest-inner">
                  <div className={`quest-thumb${q.pixel ? ' pixelated' : ''}`}>
                    <img src={`${baseUrl}${q.img}`} alt="" loading="lazy" />
                  </div>
                  <div className="quest-body">
                    <h3>{q.title}</h3>
                    <p>{q.blurb}</p>
                    <ul className="tags">
                      {q.tags.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ---------- Badges ---------- */}
        <section className="section-block">
          <header className="section-head">
            <Pixel art="heart" scale={4} />
            <div>
              <p className="label">badges collected</p>
              <h2>Achievements</h2>
            </div>
          </header>
          <div className="badges">
            {achievements.map((a, i) => (
              <div className={`px badge tone-${TONES[(i + 1) % TONES.length]}`} key={a.title}>
                <Pixel art="star" scale={5} />
                <div>
                  <strong>{a.title}</strong>
                  <span>{a.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Continue? ---------- */}
        <section className="continue">
          <div className="px win continue-win">
            <WinBar title="save point" tone="lilac" />
            <div className="continue-body">
              <Pixel art="heart" scale={8} className="bounce" />
              <h2>Continue?</h2>
              <p>Let's make something magical together.</p>
              <div className="hero-actions center">
                <a className="px btn tone-pink" href={`https://www.linkedin.com/in/${siteConfig.socialMedia.linkedin}`} target="_blank" rel="noopener noreferrer">▶ YES! (LinkedIn)</a>
                <a className="px btn tone-sky" href={`https://github.com/${siteConfig.socialMedia.github}`} target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }
}

Index.title = 'Home';

module.exports = Index;
