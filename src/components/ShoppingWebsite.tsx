import { shop } from '../data/projects';
import { ProjectHeader } from './ProjectHeader';

export function ShoppingWebsite() {
  return (
    <section className="band" id="shop">
      <div className="wrap">
        <ProjectHeader title={shop.title} role={shop.role} summary={shop.summary} />
        <ol className="layers" aria-label="How the application is structured">
          {shop.layers.map(({ title, text }) => (
            <li key={title}>
              <strong>{title}</strong>
              {text}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
