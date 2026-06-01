async function anonimizar() {
  const texto = document.getElementById('textoInput').value.trim()
  if (!texto) return

  document.getElementById('loading').classList.add('visible')
  document.getElementById('resultado').classList.remove('visible')

  try {
    const res = await fetch('/api/anonimacion/analizar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texto })
    })
    const data = await res.json()
    if (data.error) throw new Error(data.error)

    document.getElementById('resultText').textContent = data.textoAnonimizado || 'Sin resultado.'

    if (data.entidadesDetectadas && data.entidadesDetectadas.length) {
      const lista = data.entidadesDetectadas.map(e =>
        `• ${e.texto} → ${e.categoria} (${e.confianza}%)`
      ).join('\n')
      document.getElementById('entidades').textContent = lista
      document.getElementById('entidadesSection').style.display = 'block'
    }

    document.getElementById('resultado').classList.add('visible')
  } catch (err) {
    document.getElementById('resultText').textContent = 'Error: ' + err.message
    document.getElementById('resultado').classList.add('visible')
  } finally {
    document.getElementById('loading').classList.remove('visible')
  }
}
