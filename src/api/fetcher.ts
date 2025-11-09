const BASE_URL = 'https://tech-test-backend.dwsbrazil.io'

export async function fetchData<T>(endpoint: string): Promise<T> {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`Erro ${response.status}: ${errorText}`)
      throw new Error(`Falha na requisição: ${response.status}`)
    }

    return (await response.json()) as T
  } catch (error) {
    console.error(`Erro ao buscar ${endpoint}:`, error)
    throw error instanceof Error ? error : new Error('Erro desconhecido')
  }
}
