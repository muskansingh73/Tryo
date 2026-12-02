export default function ProjectCard({ tag, title, text, result }) {
  return (
    <article className="project">
      <div className="thumb"><div /></div>
      <div className="pbody">
        <span className="tag">{tag}</span>
        <h3>{title}</h3>
        <p>{text}</p>
        <p className="result">{result}</p>
      </div>
    </article>
  );
}
