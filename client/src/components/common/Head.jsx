export default function Head({ kicker, title, children, center }) {
  return (
    <div className={`head ${center ? "center" : ""}`}>
      {kicker && <span className="kicker">{kicker}</span>}
      <h2>{title}</h2>
      {children && <p className="sub">{children}</p>}
    </div>
  );
}
