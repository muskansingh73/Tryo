import Head from "./Head.jsx";

export default function PageBanner({ kicker, title, intro }) {
  return (
    <section className="band small">
      <div className="wrap"><Head kicker={kicker} title={title}>{intro}</Head></div>
    </section>
  );
}
