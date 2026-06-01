async function responder() {
  const contexto = document.getElementById('contextoInput').value.trim()
  const pregunta = document.getElementById('preguntaInput').value.trim()
  if (!contexto || !pregunta) return

  document.getElementById('loading').classList.add('visible')
  document.getElementById('resultado').classList.remove('visible')

  try {
    const res = await fetch('/api/preguntas/analizar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contexto, pregunta })
    })
    const data = await res.json()
    if (data.error) throw new Error(data.error)

    document.getElementById('resultText').textContent =
      `Respuesta: ${data.respuesta}\nConfianza: ${data.confianza}%`
    document.getElementById('resultado').classList.add('visible')
  } catch (err) {
    document.getElementById('resultText').textContent = 'Error: ' + err.message
    document.getElementById('resultado').classList.add('visible')
  } finally {
    document.getElementById('loading').classList.remove('visible')
  }
}
