const suscriptionKey = process.env.AZURE_KEY
const endpoint = process.env.AZURE_ENDPOINT

const URL = `${endpoint}/language/analyze-text/jobs?api-version=2023-04-01`

async function resumirTexto(texto, cantidadFrases = 3) {
  const cuerpo = {
    displayName: 'Resumen_Azure_IA',
    analysisInput: {
      documents: [{ id: '1', language: 'es', text: texto }]
    },
    tasks: [{
      kind: 'ExtractiveSummarization',
      taskName: 'Resumen',
      parameters: { sentenceCount: cantidadFrases }
    }]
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
    throw new Error(errorData.error?.message || 'Error enviando tarea a Azure')
  }

  const URLSeguimiento = response.headers.get('operation-location')

  let resultadoFinal = null
  while (true) {
    const respuestaSeguimiento = await fetch(URLSeguimiento, {
      headers: { 'Ocp-Apim-Subscription-Key': suscriptionKey }
    })
    resultadoFinal = await respuestaSeguimiento.json()
    if (resultadoFinal.status === 'succeeded') break
    if (resultadoFinal.status === 'failed') throw new Error('Azure no pudo completar el resumen')
    await new Promise(resolve => setTimeout(resolve, 2000))
  }

  const tareaFinalizada = resultadoFinal.tasks.items[0]
  const frases = tareaFinalizada.results.documents[0].sentences

  return {
    resumen: frases.map(f => f.text).join(' '),
    frases: frases.map(f => ({ texto: f.text, rankScore: f.rankScore }))
  }
}

module.exports = { resumirTexto }
