interface Props {
  title: string;
  role: string;
  summary: string;
}

export function ProjectHeader({ title, role, summary }: Props) {
  return (
    <div className="lead-head">
      <h2>{title}</h2>
      <div>
        <p className="role">{role}</p>
        <p>{summary}</p>
      </div>
    </div>
  );
}
