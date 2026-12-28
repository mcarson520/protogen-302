// Password gate (runs on Vercel before any page is shown).
// Any username works; the password must match the SITE_PASSWORD
// environment variable set in Vercel. The password is never stored in this repo.

export const config = {
  matcher: '/(.*)',
}

export default function middleware(request: Request) {
  const expected = process.env.SITE_PASSWORD
  const header = request.headers.get('authorization')

  if (expected && header?.startsWith('Basic ')) {
    const decoded = atob(header.slice(6))
    const password = decoded.slice(decoded.indexOf(':') + 1)
    if (password === expected) return
  }

  return new Response('This demo is password protected.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Matchita data story"' },
  })
}
