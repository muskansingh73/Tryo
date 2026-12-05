import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SeoLoading from "./SeoLoading.jsx";
import SeoResult from "./SeoResult.jsx";

export default function SeoCheckerForm() {
  const [params] = useSearchParams();
  const [url, setUrl] = useState(params.get("url") || "");
  const [state, setState] = useState({ status: "idle" });
  const resultRef = useRef(null);

  async function run(target) {
    setState({ status: "loading" });
    try {
      const r = await fetch("/api/seo-check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: target }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setState({ status: "done", data: d });
    } catch (e) {
      setState({ status: "error", text: e.message || "The check failed. Try again." });
    }
  }
  useEffect(() => { if (params.get("url")) run(params.get("url")); }, []);
  useEffect(() => { if (state.status === "done") resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, [state.status]);

  const loading = state.status === "loading";
  return (
    <section className="sec wrap seo-wrap">
      <form className="seo-input big" onSubmit={(e) => { e.preventDefault(); run(url); }}>
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://yourwebsite.com" aria-label="Website link" required disabled={loading} />
        <button className="btn" type="submit" disabled={loading}>{loading ? "Checking…" : "Check score"}</button>
      </form>
      <p className="hint">No sign up needed. We only read your public page, the same way Google does.</p>
      {loading && <SeoLoading />}
      {state.status === "error" && <p className="msg err" role="alert">{state.text}</p>}
      {state.data && <div ref={resultRef}><SeoResult data={state.data} onRecheck={() => run(state.data.url)} /></div>}
    </section>
  );
}