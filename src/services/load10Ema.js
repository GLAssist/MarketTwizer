export const load10Ema = async (baseUrl) => {
  if (!baseUrl) {
    throw new Error('No API URL configured')
  }

  const endpoint = `${baseUrl}/candles/10ema`

  const response = await fetch(endpoint)
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }

  return response.json()
}