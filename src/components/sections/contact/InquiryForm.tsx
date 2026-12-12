"use client";

import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { INQUIRY_TOPICS, inquirySchema, type InquiryField } from "@/lib/validations/inquiry";
import { cn } from "@/lib/utils/cn";

type Errors = Partial<Record<InquiryField, string>>;
const ORDER: InquiryField[] = ["name", "email", "company", "topic", "message", "consent"];

const field =
  "w-full border-0 border-b border-line bg-transparent py-3 text-lg text-fg placeholder:text-muted/70 focus:border-fg focus:outline-none aria-[invalid=true]:border-[#b42318]";

/**
 * Inquiry form UI. Validation is real (shared Zod schema, inline errors, focus moves
 * to the first invalid field). Delivery is NOT connected yet: on a valid submit the
 * form says so plainly and sends nothing. The backend stage wires `onValid` to a
 * server action without changing this component's markup.
 */
export function InquiryForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [checked, setChecked] = useState(false);
  const [length, setLength] = useState(0);

  const read = () => {
    const data = new FormData(form.current!);
    return {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? "") || undefined,
      topic: String(data.get("topic") ?? ""),
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "on",
    };
  };

  const validate = (): Errors => {
    const result = inquirySchema.safeParse(read());
    if (result.success) return {};
    const next: Errors = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0] as InquiryField;
      next[key] ??= issue.message;
    }
    return next;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    const first = ORDER.find((k) => next[k]);
    if (first) {
      setChecked(false);
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setChecked(true);
  };

  /** After a failed submit, clear each error as soon as its field becomes valid. */
  const recheck = (name: InquiryField) => {
    setChecked(false);
    if (!errors[name]) return;
    const next = validate();
    setErrors((prev) => ({ ...prev, [name]: next[name] }));
  };

  const describe = (name: InquiryField) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `inq-${name}-error` : undefined,
  });
  const error = (name: InquiryField) =>
    errors[name] ? (
      <p id={`inq-${name}-error`} className="mt-2 text-sm text-[#b42318]">
        {errors[name]}
      </p>
    ) : null;
  const label = "text-label-mono text-[0.62rem] text-muted";

  return (
    <form
      ref={form}
      onSubmit={onSubmit}
      noValidate
      aria-label="Inquiry form"
      className="grid gap-x-8 gap-y-9 md:grid-cols-2"
    >
      <div>
        <label htmlFor="inq-name" className={label}>
          Name
        </label>
        <input
          id="inq-name"
          name="name"
          autoComplete="name"
          required
          maxLength={80}
          className={field}
          onBlur={() => recheck("name")}
          {...describe("name")}
        />
        {error("name")}
      </div>
      <div>
        <label htmlFor="inq-email" className={label}>
          Email
        </label>
        <input
          id="inq-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          className={field}
          onBlur={() => recheck("email")}
          {...describe("email")}
        />
        {error("email")}
      </div>
      <div>
        <label htmlFor="inq-company" className={label}>
          Company <span className="normal-case opacity-70">(optional)</span>
        </label>
        <input
          id="inq-company"
          name="company"
          autoComplete="organization"
          maxLength={120}
          className={field}
          onBlur={() => recheck("company")}
          {...describe("company")}
        />
        {error("company")}
      </div>
      <fieldset {...describe("topic")}>
        <legend className={label}>Topic</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {INQUIRY_TOPICS.map((t, i) => (
            <label key={t} className="cursor-pointer">
              <input
                type="radio"
                name="topic"
                value={t}
                defaultChecked={i === 0}
                className="peer sr-only"
                onChange={() => recheck("topic")}
              />
              <span className="inline-flex h-9 items-center rounded-full border border-line px-4 text-sm transition-colors duration-300 peer-checked:border-fg peer-checked:bg-fg peer-checked:text-bg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-fg hover:border-fg">
                {t}
              </span>
            </label>
          ))}
        </div>
        {error("topic")}
      </fieldset>
      <div className="md:col-span-2">
        <div className="flex items-baseline justify-between">
          <label htmlFor="inq-message" className={label}>
            Message
          </label>
          <span className={cn(label, length > 2000 && "text-[#b42318]")} aria-hidden>
            {length} / 2000
          </span>
        </div>
        <textarea
          id="inq-message"
          name="message"
          rows={5}
          required
          maxLength={2000}
          className={cn(field, "resize-y")}
          onChange={(e) => setLength(e.target.value.length)}
          onBlur={() => recheck("message")}
          {...describe("message")}
        />
        {error("message")}
      </div>
      <div className="md:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-muted">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-1 size-5 shrink-0 accent-[var(--color-ink)]"
            onChange={() => recheck("consent")}
            {...describe("consent")}
          />
          <span>Qtonz may use these details to reply to this inquiry.</span>
        </label>
        {error("consent")}
      </div>
      <div className="flex flex-wrap items-center gap-6 md:col-span-2">
        <Button type="submit" variant="inverse" size="lg" arrow magnetic>
          Send inquiry
        </Button>
        <p className="max-w-sm text-sm text-muted">
          Inquiry delivery is not connected yet. Nothing you type here is sent or stored.
        </p>
      </div>
      <div role="status" aria-live="polite" className="md:col-span-2">
        {checked ? (
          <p data-testid="inquiry-result" className="rounded-lg border border-dashed border-line p-5 text-fg">
            <strong className="font-semibold">Your inquiry is complete and valid, but it was not sent.</strong> Delivery
            is connected in the backend stage. Until then nothing leaves this page.
          </p>
        ) : null}
      </div>
    </form>
  );
}
