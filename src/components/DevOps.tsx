import { devops } from '../data/devops';

export function DevOps() {
  return (
    <section id="devops">
      <div className="wrap">
        <div className="lead-head">
          <h2>{devops.title}</h2>
          <p>{devops.summary}</p>
        </div>
        <ol className="flow" aria-label="Stages of the delivery pipeline">
          {devops.pipeline.map(({ title, text }) => (
            <li key={title}>
              <strong>{title}</strong>
              {text}
            </li>
          ))}
        </ol>
        <div className="deployments">
          {devops.deployments.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
