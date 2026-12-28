export const middleware = (request: Request) => {
  const sitePassword = process.env.SITE_PASSWORD

  // Skip auth for some paths if needed
  const path = new URL(request.url).pathname
  if (path.startsWith('/_next') || path.startsWith('/api')) {
    return
  }

  // If no password is set, allow access
  if (!sitePassword) {
    return
  }

  // Check for Basic Auth header
  const auth = request.headers.get('authorization')

  if (!auth || !auth.startsWith('Basic ')) {
    return new Response('Unauthorized', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Site Password"',
      },
    })
  }

  // Decode and verify credentials
  const encoded = auth.slice(6)
  const decoded = Buffer.from(encoded, 'base64').toString('utf-8')
  const [username, password] = decoded.split(':')

  // Accept any username with the correct password
  if (password !== sitePassword) {
    return new Response('Unauthorized', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Site Password"',
      },
    })
  }
}
