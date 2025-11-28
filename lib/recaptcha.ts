export async function validateRecaptcha(token: string) {
  if (!process.env.RECAPTCHA_SECRET_KEY) return false;

  const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`,
  });

  const data = await res.json();
  return (data?.score || 0) > 0.5;
}
