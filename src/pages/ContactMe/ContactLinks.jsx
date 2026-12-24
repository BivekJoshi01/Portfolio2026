import React from "react";
import { useTranslation } from "react-i18next";
import { Check, Copy, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { CONTACT_EMAIL, LINKEDIN_URL } from "../../data/profile";
import useCopy from "./useCopy";

// Ways to reach me without the form
const ContactLinks = () => {
  const { t } = useTranslation();
  const [copied, copy] = useCopy();

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="contact-link col-span-2">
        <a href={`mailto:${CONTACT_EMAIL}`} className="flex flex-1 items-center gap-3 min-w-0">
          <Mail size={20} aria-hidden className="shrink-0 text-(--accent)" />
          <span className="truncate sm:text-lg font-semibold">{CONTACT_EMAIL}</span>
        </a>
        <button type="button" className="contact-small-button" onClick={() => copy(CONTACT_EMAIL)}>
          {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
          <span aria-live="polite">{t(copied ? "contact_copied" : "contact_copy")}</span>
        </button>
      </div>
      <a className="contact-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
        <FaLinkedin size={20} aria-hidden className="text-(--accent)" />
        <span className="font-semibold">LinkedIn</span>
      </a>
      <a className="contact-link" href="https://github.com/BivekJoshi01" target="_blank" rel="noreferrer">
        <FaGithub size={20} aria-hidden className="text-(--accent)" />
        <span className="font-semibold">GitHub</span>
      </a>
    </div>
  );
};

export default ContactLinks;
