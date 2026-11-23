export class ApiError extends Error {
  status: number
  data: any
  constructor(status: number, data: any) {
    super(`Request failed with status: ${status}`)
    this.status = status
    this.data = data
  }
}

function getCookie(name: string) {
  return document.cookie
    .split('; ')
    .find((row) => row.startsWith(name + '='))
    ?.split('=')[1]
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const method = (options.method ?? 'GET').toUpperCase()
  const headers = new Headers(options.headers)

  if (options.body) headers.set('Content-Type', 'application/json')

  // Django requires the CSRF token on writes when using session auth
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    const csrf = getCookie('csrftoken')
    if (csrf) headers.set('X-CSRFToken', decodeURIComponent(csrf))
  }

  const res = await fetch(`/api${path}`, { ...options, headers })
  const data = res.status === 204 ? null : await res.json().catch(() => null)

  if (!res.ok) throw new ApiError(res.status, data)
  return data as T

}
