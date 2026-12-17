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
        <div className="feature">
          <h3>Payment processing</h3>
          <p>I built and enhanced the flows that carry a payment through each stage.</p>
        </div>
        <ol className="flow four" aria-label="Stages of a payment">
          {banking.paymentStages.map(({ title, text }) => (
            <li key={title}>
              <strong>{title}</strong>
              {text}
            </li>
          ))}
        </ol>
        <div className="feature">
          <h3>What I built</h3>
        </div>
        <PointGrid points={banking.work} />
        <p className="stack">
          <b>Built with</b> {banking.builtWith}
          <br />
          <b>Tested and deployed with</b> {banking.testedWith}
        </p>
      </div>
    </section>
  );
}
