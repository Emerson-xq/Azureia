const preview = document.getElementById('preview')
const loading = document.getElementById('loading')
const resultado = document.getElementById('resultado')

function previsualizarImagen() {
  const url = document.getElementById('imageURL').value.trim()
  if (url) {
    preview.src = url
    preview.classList.add('visible')
  } else {
    preview.classList.remove('visible')
  }
}

async function analizarImagen() {
  const imageURL = document.getElementById('imageURL').value.trim()
  if (!imageURL) return

  loading.classList.add('visible')
  resultado.classList.remove('visible')

  try {
    const res = await fetch('/api/imagen/analizar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageURL })
    })
    const data = await res.json()

    if (data.descripcion) {
      document.getElementById('desc').textContent = data.descripcion
      document.getElementById('descRow').style.display = 'flex'
      document.getElementById('conf').textContent = data.confianza || '—'
      document.getElementById('confRow').style.display = 'flex'
      
      if (data.etiquetas && data.etiquetas.length) {
        const tagsEl = document.getElementById('tags')
        tagsEl.innerHTML = data.etiquetas.map(t => `<span class="tag">${t}</span>`).join('')
        document.getElementById('tagsSection').style.display = 'block'
      }
      document.getElementById('rawResult').style.display = 'none'
    } else {
      document.getElementById('rawResult').textContent = JSON.stringify(data, null, 2)
      document.getElementById('rawResult').style.display = 'block'
    }

    resultado.classList.add('visible')
  } catch (err) {
    document.getElementById('rawResult').textContent = 'Error: ' + err.message
    document.getElementById('rawResult').style.display = 'block'
    resultado.classList.add('visible')
  } finally {
    loading.classList.remove('visible')
  }
}
