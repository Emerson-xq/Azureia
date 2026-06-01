async function extraerFrases() {
  const texto = document.getElementById('textoInput').value.trim()
  if (!texto) return

  document.getElementById('loading').classList.add('visible')
  document.getElementById('resultado').classList.remove('visible')

  try {
    const res = await fetch('/api/extraccion/analizar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texto })
    })
    const data = await res.json()
    if (data.error) throw new Error(data.error)

    if (data.frasesClave && data.frasesClave.length) {
      document.getElementById('resultText').textContent = data.frasesClave.map(f => `• ${f}`).join('\n')
    } else {
      document.getElementById('resultText').textContent = 'No se extrajeron frases clave.'
    }

    document.getElementById('resultado').classList.add('visible')
  } catch (err) {
    document.getElementById('resultText').textContent = 'Error: ' + err.message
    document.getElementById('resultado').classList.add('visible')
  } finally {
    document.getElementById('loading').classList.remove('visible')
  }
}
