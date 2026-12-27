"use client";

import { useRef, type ReactNode } from "react";
import { PRIVACY_NOTICE, WEBSITE_TERMS } from "@/lib/site-content";

/** A text button that opens the privacy notice or website terms in a dialog. */
export function LegalLink({ doc, children }: { doc: "privacy" | "terms"; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const title = doc === "privacy" ? "Privacy notice" : "Website terms";
  const content = doc === "privacy" ? PRIVACY_NOTICE : WEBSITE_TERMS;

  return (
    <>
      <button type="button" className="flink" onClick={() => ref.current?.showModal()}>
        {children}
      </button>
      <dialog
        ref={ref}
        className="legaldlg"
        aria-label={title}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div className="lin">
          <div className="ltop">
            <h2>{title}</h2>
            <button className="close" type="button" aria-label="Close" onClick={() => ref.current?.close()}>
              ×
            </button>
          </div>
          <p>{content.intro}</p>
          {content.sections.map((s) => (
            <div key={s.title}>
              <h3>{s.title}</h3>
              {"bullets" in s ? (
                <ul>
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : (
                <p>{s.body}</p>
              )}
            </div>
          ))}
        </div>
      </dialog>
    </>
  );
}
