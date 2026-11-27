import { useEffect, useId, useRef, useState } from "react";
import "../styles/unlock.css";

const PASSCODE_LENGTH = 4;

/**
 * Placeholder for Cheli's future private content. Input stays in component
 * memory and is never checked, sent to a service, or stored.
 */
export function UnlockPage() {
  const inputId = useId();
  const statusId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [cursor, setCursor] = useState(0);
  const complete = value.length === PASSCODE_LENGTH;

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <main className="page-scroller unlock-page" data-page="unlock">
      <div className="unlock-panel">
        <label className="unlock-label" htmlFor={inputId}>Please enter passcode</label>
        <div className="unlock-entry">
          <input
            ref={inputRef}
            id={inputId}
            className="unlock-input"
            type="text"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={PASSCODE_LENGTH}
            value={value}
            aria-describedby={statusId}
            onChange={(event) => {
              setValue(event.currentTarget.value.slice(0, PASSCODE_LENGTH));
              setCursor(event.currentTarget.selectionStart ?? event.currentTarget.value.length);
            }}
            onSelect={(event) => setCursor(event.currentTarget.selectionStart ?? value.length)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          <label className="unlock-slots" htmlFor={inputId} aria-hidden="true">
            {Array.from({ length: PASSCODE_LENGTH }, (_, index) => (
              <span
                key={index}
                className={`unlock-slot${focused && index === Math.min(cursor, PASSCODE_LENGTH - 1) ? " is-active" : ""}`}
              >
                {value[index]
                  ? <span className="unlock-dot" />
                  : focused && index === cursor && <span className="unlock-caret" />}
              </span>
            ))}
          </label>
        </div>
        <p className="unlock-status" id={statusId} role="status" aria-live="polite" aria-atomic="true">
          {complete ? "This private area is not connected yet." : ""}
        </p>
      </div>
    </main>
  );
}
