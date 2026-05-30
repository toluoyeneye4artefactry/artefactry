export async function POST(req: Request) {
  const body = await req.text();
  console.log("ECHO WEBHOOK HIT:", body.slice(0, 200));
  return new Response("ok");
}
