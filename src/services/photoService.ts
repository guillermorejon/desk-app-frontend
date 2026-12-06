import { API_URL } from '@/utils/api'

export function getUserPhotoUrl(
    userId?: string | null,
    withCacheBust = false
): string | undefined {

    if (!userId) {
        return undefined
    }

    const url = `${API_URL}/api/users/${userId}/photo`

    if (!withCacheBust) {
        return url
    }

    return `${url}?v=${Date.now()}`
}