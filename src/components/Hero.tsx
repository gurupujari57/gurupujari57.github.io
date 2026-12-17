import { profile } from '../data/profile';

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div>
          <h1>{profile.name}</h1>
          <p className="title">
            Java <span className="nowrap">full-stack</span> developer
          </p>
          <p className="lede">{profile.intro}</p>
          <div className="actions">
            <a className="btn solid" href="#projects">
              See projects
            </a>
            <a className="btn" href={profile.resume}>
              Resume
            </a>
            <a className="btn" href={profile.github}>
              GitHub
            </a>
            <a className="btn" href={profile.linkedin}>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
