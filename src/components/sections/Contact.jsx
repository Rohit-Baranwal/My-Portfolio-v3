// src/components/sections/Contact.jsx
import { useState } from "react";
import { CONTACT_LINKS } from "../../data/portfolioData";

// EmailJS keys from environment variables (Vite: import.meta.env)
const EJS_SERVICE  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EJS_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EJS_KEY      = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// ── Contact info row ──────────────────────────────────────────────────────────
function ContactRow({ icon, lbl, val, href, external }) {
  return (
    <a
      href={href}
      className="c-row"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <div className="c-icon">{icon}</div>
      <div>
        <div className="c-lbl">{lbl}</div>
        <div className="c-val">{val}</div>
      </div>
      <div className="c-arr">→</div>
    </a>
  );
}

// ── Contact form ──────────────────────────────────────────────────────────────
function ContactForm() {
  const [form, setForm]    = useState({ name: "", email: "", subject: "", message: "" });
  const [msg, setMsg]      = useState({ text: "", type: "" });
  const [sending, setSend] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const send = async () => {
    const { name, email, subject, message } = form;
    if (!name || !email || !subject || !message) {
      setMsg({ text: "Please fill in all fields.", type: "err" });
      return;
    }

    setSend(true);
    setMsg({ text: "", type: "" });

    try {
      await window.emailjs.send(
        EJS_SERVICE,
        EJS_TEMPLATE,
        { from_name: name, from_email: email, subject, message },
        EJS_KEY
      );
      setMsg({ text: "Message sent! I'll get back to you soon.", type: "ok" });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setMsg({
        text: "Oops — something went wrong. Please email me directly.",
        type: "err",
      });
    }

    setSend(false);
  };

  return (
    <div className="form rv3" id="contactForm">
      <div className="fg">
        <label className="flbl">Your Name</label>
        <input className="fi" type="text" placeholder="Jane Smith"
          value={form.name} onChange={set("name")} required />
      </div>

      <div className="fg">
        <label className="flbl">Email Address</label>
        <input className="fi" type="email" placeholder="jane@company.com"
          value={form.email} onChange={set("email")} required />
      </div>

      <div className="fg">
        <label className="flbl">Subject</label>
        <input className="fi" type="text" placeholder="Let's collaborate..."
          value={form.subject} onChange={set("subject")} required />
      </div>

      <div className="fg">
        <label className="flbl">Message</label>
        <textarea className="fi" placeholder="Tell me about your project..."
          value={form.message} onChange={set("message")} required />
      </div>

      <button className="fsub" disabled={sending} onClick={send}>
        {sending ? "Sending…" : "Send Message ✦"}
      </button>

      {msg.text && (
        <div className={`form-msg ${msg.type}`}>{msg.text}</div>
      )}
    </div>
  );
}

// ── Contact section ───────────────────────────────────────────────────────────
export default function Contact() {
  return (
    <section className="sec" id="contact" aria-label="Contact Rohit Baranwal">
      <div className="sec-lbl rv">04 — Contact</div>

      <div className="contact-grid">
        {/* ── Left: headline + contact links ── */}
        <div>
          <div className="contact-big rv">
            Let's<br />
            <span className="acc">Build</span><br />
            Together.
          </div>

          <p className="contact-sub rv">
            Open to full-time roles, freelance, and collaboration. If you have
            something exciting to build, I'd love to hear about it.
          </p>

          <div className="c-links rv">
            {CONTACT_LINKS.map((c) => (
              <ContactRow key={c.lbl} {...c} />
            ))}
          </div>
        </div>

        {/* ── Right: EmailJS form ── */}
        <ContactForm />
      </div>
    </section>
  );
}
