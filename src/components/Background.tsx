import { background } from '../data/background';

export function Background() {
  return (
    <section className="band" id="experience">
      <div className="wrap">
        <h2>Experience and education</h2>
        {background.map(({ heading, entries }) => (
          <div className="group" key={heading}>
            <h3>{heading}</h3>
            <div>
              {entries.map(({ title, when, text }) => (
                <div className="entry" key={title}>
                  <strong>{title}</strong>
                  <span className="when">{when}</span>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
