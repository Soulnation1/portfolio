export function mailtoHref(email: string): string {
  if (!email) return "";
  return email.startsWith("mailto:") ? email : `mailto:${email}`;
}
