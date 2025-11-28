let attempts = 0;
let last = Date.now();

export async function GET() {
  if (Date.now() - last > 60000) {
    attempts = 0;
    last = Date.now();
  }

  attempts++;

  return Response.json({
    blocked: attempts > 10,
  });
}
