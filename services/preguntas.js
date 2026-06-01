const suscriptionKey = process.env.AZURE_KEY
const endpoint = process.env.AZURE_ENDPOINT

const url = `${endpoint}/language/:query-text?api-version=2021-10-01`

async function responderPregunta(contexto, pregunta) {
  const cuerpo = {
    question: pregunta,
    records: [{ id: 'doc1', text: contexto }]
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
    throw new Error(errorData.error?.message || 'Error en Azure QnA')
  }

  const data = await response.json()
  const mejorRespuesta = data.answers[0]

  return {
    respuesta: mejorRespuesta.answer,
    confianza: (mejorRespuesta.confidenceScore * 100).toFixed(2),
    todasLasRespuestas: data.answers.map(a => ({
      respuesta: a.answer,
      confianza: (a.confidenceScore * 100).toFixed(2)
    }))
  }
}

module.exports = { responderPregunta }
