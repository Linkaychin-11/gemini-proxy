export default async (request: Request) => {
  const url = new URL(request.url);
  const target = new URL(url.pathname + url.search, "https://generativelanguage.googleapis.com");
  const headers = new Headers(request.headers);
  headers.delete("host");
  return await fetch(target.toString(), {
    method: request.method,
    headers,
    body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
  });
};
