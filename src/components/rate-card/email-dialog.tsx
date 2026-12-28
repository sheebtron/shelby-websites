"use client";

import { createContext, useContext, useRef, type ReactNode, type SubmitEvent } from "react";

const EMAIL = "shelby@lockedn.gg";

type Draft = { subject: string; message: string };

const OpenDialogContext = createContext<(draft?: Draft) => void>(() => {});

export function EmailDialogProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const open = (draft?: Draft) => {
    if (draft && subjectRef.current && messageRef.current) {
      subjectRef.current.value = draft.subject;
      messageRef.current.value = draft.message;
    }
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(subjectRef.current?.value.trim() ?? "");
    const body = encodeURIComponent(messageRef.current?.value.trim() ?? "");
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    close();
  };

  return (
    <OpenDialogContext value={open}>
      {children}
      <dialog
        ref={dialogRef}
        id="email-dialog"
        aria-labelledby="email-title"
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        <form id="email-form" onSubmit={onSubmit}>
          <div className="dialog-heading">
            <h2 id="email-title">Email Shelby Kat</h2>
            <button className="dialog-close" type="button" aria-label="Close" onClick={close}>
              ×
            </button>
          </div>
          <p>Send a message to {EMAIL}</p>
          <label htmlFor="email-subject">Subject</label>
          <input
            ref={subjectRef}
            id="email-subject"
            name="subject"
            required
            placeholder="Partnership inquiry"
          />
          <label htmlFor="email-message">Message</label>
          <textarea
            ref={messageRef}
            id="email-message"
            name="message"
            required
            rows={6}
            placeholder="Tell me about your idea"
          />
          <button className="button primary" type="submit">
            Continue to email
          </button>
          <p className="email-note">This opens your email app with your message ready to send.</p>
        </form>
      </dialog>
    </OpenDialogContext>
  );
}

export function EmailButton({
  className,
  draft,
  children,
}: {
  className: string;
  draft?: Draft;
  children: ReactNode;
}) {
  const open = useContext(OpenDialogContext);
  return (
    <button type="button" className={className} onClick={() => open(draft)}>
      {children}
    </button>
  );
}
