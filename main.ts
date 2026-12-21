Deno.serve(async (req: Request) => {
  const url = new URL(req.url);
  const target = new URL(url.pathname + url.search, "https://generativelanguage.googleapis.com");
  const headers = new Headers(req.headers);
  headers.delete("host");
  return await fetch(target.toString(), {
    method: req.method,
    headers,
    body: req.method === "GET" || req.method === "HEAD" ? undefined : req.body,
  });
});
