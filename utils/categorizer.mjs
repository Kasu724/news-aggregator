const classifierBaseUrl = process.env.CLASSIFIER_SERVICE_URL ?? 'http://localhost:8000'

export async function getCategory(text) {
  try {
    const response = await fetch(`${classifierBaseUrl}/classify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    })

    if (!response.ok) {
      throw new Error(`Classifier service error: ${response.status} ${response.statusText}`)
    }

    const result = await response.json()
    return result.category || 'General'
  } catch (error) {
    console.error(
      'Error calling classifier service:',
      error instanceof Error ? error.message : error
    )
    return 'General'
  }
}
