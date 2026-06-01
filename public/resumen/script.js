async function resumir() {
  const texto = document.getElementById('textoInput').value.trim()
  const cantidad = parseInt(document.getElementById('cantidadFrases')?.value || '3')
  if (!texto) return

  document.getElementById('loading').classList.add('visible')
  document.getElementById('resultado').classList.remove('visible')

  try {
    const res = await fetch('/api/resumen/analizar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texto, cantidadFrases: cantidad })
    })
    const data = await res.json()
    if (data.error) throw new Error(data.error)

    document.getElementById('resultText').textContent = data.resumen || 'Sin resultado.'
    document.getElementById('resultado').classList.add('visible')
  } catch (err) {
    document.getElementById('resultText').textContent = 'Error: ' + err.message
    document.getElementById('resultado').classList.add('visible')
  } finally {
    document.getElementById('loading').classList.remove('visible')
  }
}
