import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SeoResult from "./SeoResult.jsx";

export default function SeoCheckerForm() {
  const [params] = useSearchParams();
  const [url, setUrl] = useState(params.get("url") || "");
  const [state, setState] = useState({ status: "idle" });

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

  return (
    <section className="sec wrap narrow">
      <form className="seo-input big" onSubmit={(e) => { e.preventDefault(); run(url); }}>
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://yourwebsite.com" aria-label="Website link" required />
        <button className="btn" type="submit" disabled={state.status === "loading"}>{state.status === "loading" ? "Checking…" : "Check score"}</button>
      </form>
      {state.status === "error" && <p className="msg err">{state.text}</p>}
      {state.data && <SeoResult data={state.data} />}
    </section>
  );
}
