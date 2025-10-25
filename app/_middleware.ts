// app/_middleware.ts
export function middleware(request: Request) {
  const url = request.url;

  // Static redirect example
  if (url.includes("/dashboard")) {
    return Response.redirect("/(auth)/login");
  }

  // Continue normally
  return undefined;
}
