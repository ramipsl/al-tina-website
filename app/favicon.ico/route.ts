const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <rect width="32" height="32" fill="#F3EDE1"/>
  <g fill="none" stroke="#173F32" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
    <path d="M16 3.95 25.45 7.65v8.25c0 6.15-3.95 10.55-9.45 12.45-5.5-1.9-9.45-6.3-9.45-12.45V7.65L16 3.95Z"/>
    <path d="M16 3.95c-2.9 4.2-4.35 8.2-4.35 12 0 4.7 1.45 8.85 4.35 12.4" opacity="0.48"/>
  </g>
  <path d="M15.05 10.75h1.9v4h4v1.9h-4v4h-1.9v-4h-4v-1.9h4v-4Z" fill="#173F32"/>
</svg>`;

export function GET() {
  return new Response(iconSvg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
