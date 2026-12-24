import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Check, Copy, Send } from "lucide-react";
import { CONTACT_EMAIL } from "../../data/profile";
import useCopy from "./useCopy";
import "./ContactMe.css";

const MESSAGE_LIMIT = 1000;
const TOPICS = ["project", "job", "hello"];
const EMPTY_FORM = { name: "", email: "", topic: TOPICS[0], message: "" };

// The contact form. compact: tighter, for the end of the home page
const ContactCard = ({ compact = false }) => {
  const { t } = useTranslation();
  const [form, setForm] = useState(EMPTY_FORM);
  const [opened, setOpened] = useState(false);
  const [copied, copy] = useCopy();

  const handle = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setOpened(false);
  };

  const subject = `${t(`contact_topic_${form.topic}`)}: ${form.name.trim()}`;
  const body = `${form.message.trim()}\n\n${form.name.trim()} (${form.email.trim()})`;

  const onSubmit = (e) => {
    e.preventDefault();
    // Opens the visitor's mail app with everything filled in. The page cannot
    // tell whether one exists, so the text stays and can be copied instead.
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form onSubmit={onSubmit} className={`contact-form ${compact ? "contact-form-compact" : ""}`}>
      <div>
        <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">{t("contact_form_title")}</h3>
        {!compact && <p className="mt-1 opacity-90">{t("contact_form_intro")}</p>}
      </div>

      <fieldset>
        <legend className="contact-label">{t("contact_topic")}</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((topic) => (
            <label key={topic} className="contact-topic">
              <input
                type="radio"
                name="topic"
                value={topic}
                checked={form.topic === topic}
                onChange={handle}
                className="sr-only"
              />
              {t(`contact_topic_${topic}`)}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label>
          <span className="contact-label">{t("contact_name")}</span>
          <input
            className="contact-field"
            name="name"
            required
            autoComplete="name"
            value={form.name}
            onChange={handle}
          />
        </label>
        <label>
          <span className="contact-label">{t("contact_email")}</span>
          <input
            className="contact-field"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handle}
          />
        </label>
      </div>

      <label className="contact-message">
        <span className="contact-label">{t("contact_message")}</span>
        <textarea
          className="contact-field"
          name="message"
          rows={compact ? 3 : 5}
          required
          maxLength={MESSAGE_LIMIT}
          placeholder={t(`contact_message_${form.topic}`)}
          value={form.message}
          onChange={handle}
        />
      </label>

      <div>
        <button type="submit" className="contact-send">
          <Send size={18} aria-hidden />
          {t("contact_send")}
        </button>
        <div role="status" className="mt-3 min-h-10 text-sm">
          {opened ? (
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p className="flex-1 basis-56">{t("contact_opened")}</p>
              <button
                type="button"
                className="contact-small-button"
                onClick={() => copy(`${CONTACT_EMAIL}\n${subject}\n\n${body}`)}
              >
                {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
                {t(copied ? "contact_copied" : "contact_copy_message")}
              </button>
            </div>
          ) : (
            <p className="opacity-90">{t("contact_send_hint")}</p>
          )}
        </div>
      </div>
    </form>
  );
};

export default ContactCard;
