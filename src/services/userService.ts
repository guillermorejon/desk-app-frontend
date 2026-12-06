import http from '@/api/http'

export { getUserPhotoUrl } from './photoService'

export const searchUsers = async (
    query: string
) => {

    const response = await http.get(
        '/api/users/search',
        {
            params: { query }
        }
    )

    return response.data
}