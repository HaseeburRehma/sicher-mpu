"use client";

import { FormEvent, useState } from "react";
import { amTopics } from "@/lib/aggression";

// Figma "Enquiry Form" — posts to the existing /api/contact route
// (Anliegen is sent as `grund`, which the mail template already shows).
export default function EnquiryForm({ topic }: { topic?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    if (data.company) return setState("sent");
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="am-form" role="status">
        <p className="am-form-title">Danke – wir melden uns.</p>
        <p style={{ fontSize: 15, lineHeight: 1.6 }}>
          Ihre Anfrage ist bei uns angekommen. Wir melden uns in der Regel innerhalb von 24
          Stunden. Alles, was Sie uns schreiben, behandeln wir vertraulich.
        </p>
      </div>
    );
  }

  return (
    <form className="am-form" onSubmit={onSubmit} noValidate>
      <p className="am-form-title">Situation schildern</p>

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="am-company">Firma</label>
        <input id="am-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="am-form-row">
        <div className="am-field">
          <label htmlFor="am-vorname">Vorname</label>
          <input id="am-vorname" name="vorname" placeholder="Max" required autoComplete="given-name" />
        </div>
        <div className="am-field">
          <label htmlFor="am-nachname">Nachname</label>
          <input id="am-nachname" name="nachname" placeholder="Mustermann" required autoComplete="family-name" />
        </div>
      </div>
      <div className="am-form-row">
        <div className="am-field">
          <label htmlFor="am-email">E-Mail</label>
          <input id="am-email" name="email" type="email" placeholder="max@beispiel.de" required autoComplete="email" />
        </div>
        <div className="am-field">
          <label htmlFor="am-telefon">Telefon</label>
          <input id="am-telefon" name="telefon" type="tel" placeholder="0176 …" autoComplete="tel" />
        </div>
      </div>
      <div className="am-field">
        <label htmlFor="am-grund">Ihr Anliegen</label>
        <select id="am-grund" name="grund" defaultValue={topic ?? ""} required>
          <option value="" disabled>
            Bitte wählen
          </option>
          {amTopics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="am-field">
        <label htmlFor="am-beschreibung">Worum geht es genau?</label>
        <textarea
          id="am-beschreibung"
          name="beschreibung"
          placeholder="Kurze Beschreibung Ihrer Situation. Wir behandeln alles vertraulich."
        />
      </div>
      <label className="am-consent">
        <input type="checkbox" name="datenschutz" required />
        <span>
          Ich habe die <a href="/datenschutz">Datenschutzerklärung</a> gelesen und stimme zu.
        </span>
      </label>
      <button type="submit" className="btn btn-primary" disabled={state === "sending"}>
        {state === "sending" ? "Wird gesendet …" : "Anfrage senden"} <span className="arrow">→</span>
      </button>
      {state === "error" && (
        <p className="am-form-msg" role="alert">
          Das hat leider nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie an{" "}
          <a href="mailto:info@sichermpu.de">info@sichermpu.de</a>.
        </p>
      )}
    </form>
  );
}
