const suscriptionKey = process.env.AZURE_KEY
const endpoint = process.env.AZURE_ENDPOINT

const url = `${endpoint}/vision/v3.2/analyze?visualFeatures=Description,Tags,Objects`

async function analizarContenido(imageURL) {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': suscriptionKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ url: imageURL })
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.error?.message || 'Error en Azure Vision')
  }

  const data = await response.json()

  return {
    descripcion: data.description?.captions?.[0]?.text || '',
    confianza: ((data.description?.captions?.[0]?.confidence || 0) * 100).toFixed(2),
    etiquetas: (data.tags || []).map(t => ({
      nombre: t.name,
      confianza: (t.confidence * 100).toFixed(2)
    })),
    objetos: (data.objects || []).map(o => ({
      objeto: o.object,
      confianza: (o.confidence * 100).toFixed(2),
      posicion: { x: o.rectangle.x, y: o.rectangle.y, w: o.rectangle.w, h: o.rectangle.h }
    }))
  }
}

module.exports = { analizarContenido }
