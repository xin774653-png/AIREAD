export function getCookieValue(cookieHeader: string, key: string): string | undefined {
  const cookies = cookieHeader.split(';')

  for (const cookiePart of cookies) {
    const [cookieKey, ...cookieValueParts] = cookiePart.trim().split('=')
    if (cookieKey === key) {
      return cookieValueParts.join('=')
    }
  }

  return undefined
}
