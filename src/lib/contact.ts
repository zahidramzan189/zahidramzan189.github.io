/** Shared validation for the contact form (used on the client and the server). */

export type ContactInput = { name: string; email: string; subject: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const LIMITS = { name: 100, email: 200, subject: 150, message: 5000, minMessage: 10 } as const;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

export function validateContact(input: Partial<Record<keyof ContactInput, unknown>>): { data?: ContactInput; errors: ContactErrors } {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const data = {
    name: str(input.name),
    email: str(input.email),
    subject: str(input.subject),
    message: str(input.message),
  };
  const errors: ContactErrors = {};
  if (!data.name) errors.name = "Please enter your name.";
  else if (data.name.length > LIMITS.name) errors.name = `Name must be under ${LIMITS.name} characters.`;
  if (!data.email) errors.email = "Please enter your email.";
  else if (data.email.length > LIMITS.email || !EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (!data.subject) errors.subject = "Please add a subject.";
  else if (data.subject.length > LIMITS.subject) errors.subject = `Subject must be under ${LIMITS.subject} characters.`;
  if (data.message.length < LIMITS.minMessage) errors.message = `Message must be at least ${LIMITS.minMessage} characters.`;
  else if (data.message.length > LIMITS.message) errors.message = `Message must be under ${LIMITS.message} characters.`;
  return Object.keys(errors).length ? { errors } : { data, errors };
}
