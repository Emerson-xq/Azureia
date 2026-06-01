const suscriptionKey = process.env.AZURE_KEY
const endpoint = process.env.AZURE_ENDPOINT

const url = `${endpoint}/language/:analyze-text?api-version=2023-04-01`

async function extraerFrasesClave(texto) {
  const cuerpo = {
    kind: 'KeyPhraseExtraction',
    analysisInput: {
      documents: [{ id: '1', language: 'es', text: texto }]
    }
  }

  const response = await fetch(url, {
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
  const frases = data.results.documents[0].keyPhrases

  return { frasesClave: frases }
}

module.exports = { extraerFrasesClave }
