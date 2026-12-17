import type { Point } from '../data/projects';

/** The three-column list of what was built on a project. */
export function PointGrid({ points }: { points: Point[] }) {
  return (
    <div className="work">
      {points.map(({ title, text }) => (
        <div key={title}>
          <h4>{title}</h4>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}
