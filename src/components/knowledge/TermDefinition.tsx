"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { getTerm, termToInspection } from "@/data/knowledge";
import { LEVEL_LABELS, type FeatureProps } from "@/types/atlas";
import { EditorialEvidence } from "./EditorialEvidence";
import styles from "./knowledge.module.css";

export interface TermDefinitionProps extends Partial<FeatureProps> {
  termId: string;
  children?: ReactNode;
}
let activeExplanation: { dismiss: () => void } | undefined;

export function TermDefinition({
  termId,
  children,
  technical = false,
  onInspect,
  onNavigate,
}: TermDefinitionProps) {
  const term = getTerm(termId);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open || !dialog.current) return;
    const element = dialog.current;
    const opener = trigger.current;
    let restoreFocus = true;
    const controller = {
      dismiss: () => {
        restoreFocus = false;
        setOpen(false);
        element.close();
      },
    };
    activeExplanation?.dismiss();
    activeExplanation = controller;
    element.showModal();
    return () => {
      if (activeExplanation === controller) activeExplanation = undefined;
      element.close();
      queueMicrotask(() => {
        if (!restoreFocus || activeExplanation) return;
        if (opener?.isConnected) opener.focus({ preventScroll: true });
        else {
          const fallback = document.querySelector<HTMLElement>("main");
          if (fallback) {
            const original = fallback.getAttribute("tabindex");
            fallback.setAttribute("tabindex", "-1");
            fallback.focus({ preventScroll: true });
            if (original === null) fallback.removeAttribute("tabindex");
            else fallback.setAttribute("tabindex", original);
          }
        }
      });
    };
  }, [open]);

  if (!term) return <>{children ?? termId}</>;
  const dismiss = () => setOpen(false);
  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={styles.termTrigger}
        aria-label={`Explain ${term.term}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        {children ?? term.term}
      </button>
      {open &&
        createPortal(
          <dialog
            ref={dialog}
            className={styles.dialog}
            aria-labelledby={titleId}
            onCancel={(event) => {
              event.preventDefault();
              dismiss();
            }}
            onClose={dismiss}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                const rect = event.currentTarget.getBoundingClientRect();
                if (
                  event.clientX < rect.left ||
                  event.clientX > rect.right ||
                  event.clientY < rect.top ||
                  event.clientY > rect.bottom
                )
                  dismiss();
              }
            }}
          >
            <div className={styles.dialogContent}>
              <div className={styles.heading}>
                <div>
                  <h2 id={titleId}>{term.term}</h2>
                  <span className={styles.kind}>{term.kind}</span>
                </div>
                <button
                  type="button"
                  className={styles.action}
                  onClick={dismiss}
                  autoFocus
                  aria-label={`Close explanation of ${term.term}`}
                >
                  Close
                </button>
              </div>
              <p>{term.definition}</p>
              <p>
                <strong>Why it matters: </strong>
                {term.why}
              </p>
              {technical && (
                <p>
                  <strong>Technical detail: </strong>
                  {term.technical}
                </p>
              )}
              {term.misconception && (
                <p>
                  <strong>Keep in mind: </strong>
                  {term.misconception}
                </p>
              )}
              <EditorialEvidence
                subjectId={`term-${term.id}`}
                fields={{
                  definition: term.definition,
                  technical: term.technical,
                  why: term.why,
                  misconception: term.misconception,
                }}
              />
              {term.sources.length > 0 && (
                <ul className={styles.sources} aria-label="Definition sources">
                  {term.sources.map((source, index) => (
                    <li key={`${source.name}-${index}`}>
                      {source.url ? (
                        <a href={source.url} target="_blank" rel="noreferrer">
                          {source.name}{" "}
                          <span className={styles.kind}>(opens new tab)</span>
                        </a>
                      ) : (
                        <span>{source.name}</span>
                      )}
                      {source.scope && (
                        <span className={styles.sourceDetail}>
                          {source.scope}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              {(onInspect || onNavigate) && (
                <div className={styles.actions}>
                  {onInspect && (
                    <button
                      className={styles.action}
                      type="button"
                      onClick={() => {
                        dismiss();
                        onInspect(termToInspection(term));
                      }}
                    >
                      More detail
                    </button>
                  )}
                  {onNavigate && (
                    <button
                      className={styles.action}
                      type="button"
                      onClick={() => {
                        dismiss();
                        onNavigate(term.level);
                      }}
                    >
                      Explore {LEVEL_LABELS[term.level - 1]}
                    </button>
                  )}
                </div>
              )}
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
