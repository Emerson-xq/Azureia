async function detectarEntidades() {
  const texto = document.getElementById('textoInput').value.trim()
  if (!texto) return

  document.getElementById('loading').classList.add('visible')
  document.getElementById('resultado').classList.remove('visible')

  try {
    const res = await fetch('/api/deteccion/analizar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texto })
    })
    const data = await res.json()
    if (data.error) throw new Error(data.error)

    if (data.entidades && data.entidades.length) {
      const lista = data.entidades.map(e =>
        `• ${e.texto}\n  Categoría: ${e.categoria}${e.subcategoria ? ' / ' + e.subcategoria : ''}\n  Confianza: ${e.confianza}%`
      ).join('\n\n')
      document.getElementById('resultText').textContent = lista
    } else {
      document.getElementById('resultText').textContent = 'No se detectaron entidades.'
    }

    document.getElementById('resultado').classList.add('visible')
  } catch (err) {
    document.getElementById('resultText').textContent = 'Error: ' + err.message
    document.getElementById('resultado').classList.add('visible')
  } finally {
    document.getElementById('loading').classList.remove('visible')
  }
}
