type Props = { title?: string; children: React.ReactNode; className?: string };
export default function Card({ title, children, className = '' }: Props) {
  return <section className={`card ${className}`}>{title && <h3 className="card-title">{title}</h3>}{children}</section>;
}
