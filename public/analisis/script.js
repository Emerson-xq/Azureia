async function analizar() {
  const imageURL = document.getElementById('imageURL').value.trim()
  if (!imageURL) return

  document.getElementById('loading').classList.add('visible')
  document.getElementById('resultado').classList.remove('visible')

  try {
    const res = await fetch('/api/analisis/analizar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageURL })
    })
    const data = await res.json()
    if (data.error) throw new Error(data.error)

    document.getElementById('desc').textContent = data.descripcion
    document.getElementById('conf').textContent = data.confianza + '%'
    document.getElementById('descRow').style.display = 'flex'
    document.getElementById('confRow').style.display = 'flex'

    if (data.etiquetas && data.etiquetas.length) {
      document.getElementById('tags').innerHTML = data.etiquetas.map(t =>
        `<span class="tag">${t.nombre} (${t.confianza}%)</span>`
      ).join('')
      document.getElementById('tagsSection').style.display = 'block'
    }

    if (data.objetos && data.objetos.length) {
      document.getElementById('objetos').innerHTML = data.objetos.map(o =>
        `<div class="stat-row"><span>${o.objeto}</span><span class="stat-val">${o.confianza}%</span></div>`
      ).join('')
      document.getElementById('objetosSection').style.display = 'block'
    }

    document.getElementById('resultado').classList.add('visible')
  } catch (err) {
    document.getElementById('resultText').textContent = 'Error: ' + err.message
    document.getElementById('resultText').style.display = 'block'
    document.getElementById('resultado').classList.add('visible')
  } finally {
    document.getElementById('loading').classList.remove('visible')
  }
}

function previsualizarImagen() {
  const url = document.getElementById('imageURL').value.trim()
  const preview = document.getElementById('preview')
  if (url) {
    preview.src = url
    preview.classList.add('visible')
  } else {
    preview.classList.remove('visible')
  }
}
