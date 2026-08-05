import { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

export default function WishesWall() {
  const [wishes, setWishes] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/wishes`)
      .then((r) => r.json())
      .then((data) => setWishes(Array.isArray(data) ? data : []))
      .catch(() => setStatus({ type: "error", text: "Couldn't load wishes right now." }))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setStatus({ type: "error", text: "Add your name and a short message." });
      return;
    }
    setStatus({ type: "sending", text: "Sending…" });
    try {
      const res = await fetch(`${API_BASE}/wishes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message }),
      });
      if (!res.ok) throw new Error();
      const created = await res.json();
      setWishes((prev) => [created, ...prev]);
      setName("");
      setMessage("");
      setStatus({ type: "success", text: "Added to the wall — thank you!" });
    } catch {
      setStatus({ type: "error", text: "Something went wrong. Try again." });
    }
  }

  return (
    <section className="container">
      <h2 className="section-heading">Leave a wish</h2>
      <div className="wishes">
        <form className="wish-form" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="wish-name">Your name</label>
            <input
              id="wish-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={60}
              placeholder="e.g. Priya"
            />
          </div>
          <div>
            <label htmlFor="wish-message">Your message</label>
            <textarea
              id="wish-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={500}
              placeholder="Write something for the birthday wall…"
            />
          </div>
          <button type="submit" disabled={status.type === "sending"}>
            {status.type === "sending" ? "Sending…" : "Add wish"}
          </button>
          <p
            className={`wish-form__status ${
              status.type === "error" ? "wish-form__status--error" : ""
            }`}
          >
            {status.text}
          </p>
        </form>

        <div className="wish-list">
          {loading ? (
            <p className="wish-list__empty">Loading wishes…</p>
          ) : wishes.length === 0 ? (
            <p className="wish-list__empty">Be the first to leave a wish.</p>
          ) : (
            wishes.map((w) => (
              <article className="wish-card" key={w._id}>
                <p className="wish-card__name">{w.name}</p>
                <p className="wish-card__message">{w.message}</p>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
