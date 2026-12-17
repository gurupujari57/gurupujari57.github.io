import { banking } from '../data/projects';
import { PointGrid } from './PointGrid';
import { ProjectHeader } from './ProjectHeader';

export function BankingPlatform() {
  return (
    <section id="projects">
      <div className="wrap">
        <ProjectHeader title={banking.title} role={banking.role} summary={banking.summary} />
        <div className="results">
          {banking.results.map(({ title, text }) => (
            <p key={title}>
              <b>{title}</b>
              {text}
            </p>
          ))}
        </div>
        <h3 className="subhead">What I built</h3>
        <PointGrid points={banking.work} />
      </div>
    </section>
  );
}
