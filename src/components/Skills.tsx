import { skills } from '../data/skills';

export function Skills() {
  return (
    <section className="band" id="skills">
      <div className="wrap">
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
