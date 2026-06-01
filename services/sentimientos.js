const suscriptionKey = process.env.AZURE_KEY
const endpoint = process.env.AZURE_ENDPOINT

const URL = `${endpoint}/language/analyze-text?api-version=2023-04-01`

async function analizarSentimientos(texto) {
  const cuerpo = {
    kind: 'SentimentAnalysis',
    analysisInput: {
      documents: [{ id: '1', language: 'es', text: texto }]
    }
  }

  const response = await fetch(URL, {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': suscriptionKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(cuerpo)
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.error?.message || 'Error en Azure Language')
  }

  const data = await response.json()
  const doc = data.results.documents[0]

  return {
    sentiment: doc.sentiment,
    confidenceScores: doc.confidenceScores,
    opinions: doc.sentences?.flatMap(s =>
      (s.opinions || []).map(op => ({
        text: op.target?.text || s.text,
        sentiment: op.target?.sentiment || s.sentiment
      }))
    ) || []
  }
}

module.exports = { analizarSentimientos }
