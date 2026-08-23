export function GET(request: Request) {
  return Response.redirect(new URL("/icon.svg?v=al-tina-4", request.url), 308);
}
