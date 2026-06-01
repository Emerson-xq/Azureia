async function procesarOCR() {
  const imageURL = document.getElementById('imageURL').value.trim()
  if (!imageURL) return

  document.getElementById('loading').classList.add('visible')
  document.getElementById('resultado').classList.remove('visible')

  try {
    const res = await fetch('/api/ocr/analizar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageURL })
    })
    const data = await res.json()
    if (data.error) throw new Error(data.error)

    document.getElementById('resultText').textContent = data.texto || 'No se detectó texto.'
    document.getElementById('resultado').classList.add('visible')
  } catch (err) {
    document.getElementById('resultText').textContent = 'Error: ' + err.message
    document.getElementById('resultado').classList.add('visible')
  } finally {
    document.getElementById('loading').classList.remove('visible')
  }
}
