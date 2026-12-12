import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";

import { contactSchema } from "@/lib/contact";
import { sendContactMessage } from "@/lib/contact.functions";
import { cn } from "@/lib/utils";

type Status = { kind: "idle" } | { kind: "ok" | "error"; text: string };

const failed = "Sorry, your message could not be sent. Please try again or use the email link.";

export function ContactForm() {
  const send = useServerFn(sendContactMessage);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const mutation = useMutation({
    mutationFn: send,
    onError: () => setStatus({ kind: "error", text: failed }),
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    const form = e.currentTarget;
    const fields = new FormData(form);
    const parsed = contactSchema.safeParse({
      name: String(fields.get("name") ?? ""),
      email: String(fields.get("email") ?? ""),
      message: String(fields.get("message") ?? ""),
      trap: String(fields.get("company") ?? ""),
    });
    if (!parsed.success) {
      setStatus({
        kind: "error",
        text: "Please add your name, a valid email and a message of at least 10 characters.",
      });
      return;
    }
    setStatus({ kind: "idle" });
    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (result) => {
          if (!result.ok) {
            setStatus({ kind: "error", text: failed });
            return;
          }
          form.reset();
          setStatus({
            kind: "ok",
            text: `Thanks, ${parsed.data.name}. Your message has been sent.`,
          });
        },
      },
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-3.5">
      <label className="grid gap-1.5 text-sm font-medium">
        Your name
        <input name="name" autoComplete="name" placeholder="Jane Doe" className="field" />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Email address
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="jane@example.com"
          className="field"
        />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Message
        <textarea name="message" rows={4} placeholder="What’s on your mind?" className="field" />
      </label>
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button
        type="submit"
        disabled={mutation.isPending}
        className="btn-glass btn-cta cursor-pointer disabled:cursor-wait disabled:opacity-70"
      >
        {mutation.isPending ? "Sending…" : "Send message"}
      </button>
      <p
        role="status"
        className={cn(
          "min-h-[1.5em] text-sm font-medium",
          status.kind === "ok" && "text-success",
          status.kind === "error" && "text-destructive",
        )}
      >
        {status.kind === "idle" ? "" : status.text}
      </p>
    </form>
  );
}
