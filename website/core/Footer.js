/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

const React = require('react');

// Little pixel heart (7x6) drawn as SVG rects.
const HEART = ['.kk.kk.', 'kpwkppk', 'kppppPk', '.kpppk.', '..kPk..', '...k...'];
const COLORS = {k: '#4a3a5c', p: '#ff8fb7', P: '#e86a98', w: '#ffffff'};
const Heart = () => (
  <svg width="21" height="18" viewBox="0 0 7 6" shapeRendering="crispEdges" aria-hidden="true">
    {HEART.map((row, y) => row.split('').map((c, x) => (COLORS[c]
      ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={COLORS[c]} />
      : null)))}
  </svg>
);

class Footer extends React.Component {
  render() {
    const {config} = this.props;
    return (
      <footer className="nav-footer" id="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-name"><Heart /> {config.title}</span>
            <span className="footer-hint">made with love and pixels · psst, try the konami code</span>
          </div>
          <section className="social">
            <a className="px" href={"https://www.linkedin.com/in/" + config.socialMedia.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <img alt="" src={config.baseUrl + "img/linkedin.svg"} />
            </a>
            <a className="px" href={"https://github.com/" + config.socialMedia.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <img alt="" src={config.baseUrl + "img/github.svg"} />
            </a>
          </section>
        </div>
        <section className="copyright">{config.copyright}</section>
      </footer>
    );
  }
}

module.exports = Footer;
