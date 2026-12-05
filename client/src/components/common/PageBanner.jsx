import Head from "./Head.jsx";

// variant: "powder" (default), "dark", "cherry", "split"
export default function PageBanner({ kicker, title, intro, variant = "powder", children }) {
  return (
    <section className={`band small banner-${variant}`}>
      <div className="wrap banner-in">
        <Head kicker={kicker} title={title}>{intro}</Head>
        {children && <div className="banner-extra">{children}</div>}
      </div>
    </section>
  );
}