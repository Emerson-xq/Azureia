const suscriptionKey = process.env.AZURE_KEY
const endpoint = process.env.AZURE_ENDPOINT

const url = `${endpoint}/vision/v3.2/analyze?visualFeatures=Categories,Description,Color`

async function analizarImagen(imageURL) {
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
    etiquetas: data.description?.tags || [],
    categorias: (data.categories || []).map(c => ({ nombre: c.name, confianza: (c.score * 100).toFixed(2) })),
    colores: data.color || {}
  }
}

module.exports = { analizarImagen }
