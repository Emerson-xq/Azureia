const EJEMPLOS = {
  positivo: 'Me encanta este producto, es absolutamente increíble y superó todas mis expectativas. El servicio al cliente fue excelente y la entrega fue muy rápida.',
  negativo: 'Terrible experiencia. El producto llegó roto y el servicio al cliente fue completamente inútil. Jamás volvería a comprar aquí. Una pérdida de tiempo y dinero.',
  mixto: 'El producto tiene buena calidad pero el precio es demasiado alto. El envío fue rápido aunque el empaque dejó mucho que desear. Lo recomendaría con reservas.'
}

const SENTIMENT_CONFIG = {
  positive: { emoji: '😊', label: 'Positivo', color: 'var(--success)', labelEs: 'Positivo' },
  neutral:  { emoji: '😐', label: 'Neutral',  color: 'var(--warning)', labelEs: 'Neutral' },
  negative: { emoji: '😟', label: 'Negativo', color: 'var(--danger)',  labelEs: 'Negativo' }
}

function updateCount() {
  const text = document.getElementById('textoInput').value
  document.getElementById('charCount').textContent = text.length
}

function setExample(tipo) {
  document.getElementById('textoInput').value = EJEMPLOS[tipo]
  updateCount()
}

function limpiar() {
  document.getElementById('textoInput').value = ''
  updateCount()
  document.getElementById('resultado').classList.remove('visible')
}

async function analizarSentimientos() {
  const texto = document.getElementById('textoInput').value.trim()
  if (!texto) return

  document.getElementById('loading').classList.add('visible')
  document.getElementById('resultado').classList.remove('visible')

  try {
    const res = await fetch('/api/sentimientos/analizar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texto })
    })

    const data = await res.json()
    renderResultado(data)
  } catch (err) {
    // Fallback demo if backend not available
    renderResultadoDemo(texto)
  } finally {
    document.getElementById('loading').classList.remove('visible')
  }
}

function renderResultado(data) {
  const sentiment = data.sentiment || data.sentimiento || 'neutral'
  const scores = data.confidenceScores || data.puntuaciones || { positive: 0.33, neutral: 0.34, negative: 0.33 }

  const cfg = SENTIMENT_CONFIG[sentiment] || SENTIMENT_CONFIG.neutral
  const dominantScore = scores[sentiment] || scores.positivo || 0

  document.getElementById('sentimentEmoji').textContent = cfg.emoji
  document.getElementById('sentimentLabel').textContent = cfg.labelEs
  document.getElementById('sentimentScore').textContent = `Confianza: ${(dominantScore * 100).toFixed(1)}%`
  document.getElementById('sentimentBar').style.width = (dominantScore * 100) + '%'
  document.getElementById('sentimentBar').style.background = cfg.color

  document.getElementById('pctPositivo').textContent = ((scores.positive || scores.positivo || 0) * 100).toFixed(0) + '%'
  document.getElementById('pctNeutral').textContent  = ((scores.neutral  || scores.neutral  || 0) * 100).toFixed(0) + '%'
  document.getElementById('pctNegativo').textContent = ((scores.negative || scores.negativo || 0) * 100).toFixed(0) + '%'

  if (data.opinions && data.opinions.length) {
    const list = document.getElementById('opinionsList')
    list.innerHTML = data.opinions.map(op => {
      const badgeClass = `badge-${op.sentiment || 'neutral'}`
      return `<div class="opinion-item">
        <span class="opinion-text">${op.text || op.texto}</span>
        <span class="opinion-badge ${badgeClass}">${op.sentiment || op.sentimiento}</span>
      </div>`
    }).join('')
    document.getElementById('opinionsSection').style.display = 'block'
  }

  document.getElementById('rawResult').style.display = 'none'
  document.getElementById('resultado').classList.add('visible')
}

// Demo mode when API is not connected
function renderResultadoDemo(texto) {
  const palabrasPositivas = ['increíble','excelente','bueno','rápido','feliz','encanta','amor','perfecto','genial','recomiendo']
  const palabrasNegativas = ['terrible','malo','roto','pésimo','jamás','terrible','inútil','error','lento','decepción']

  let pos = 0, neg = 0
  const lower = texto.toLowerCase()
  palabrasPositivas.forEach(p => { if (lower.includes(p)) pos++ })
  palabrasNegativas.forEach(p => { if (lower.includes(p)) neg++ })

  let sentiment, scores
  if (pos > neg) {
    sentiment = 'positive'
    scores = { positive: 0.6 + Math.random()*0.3, neutral: 0.1, negative: 0.05 }
  } else if (neg > pos) {
    sentiment = 'negative'
    scores = { positive: 0.05, neutral: 0.1, negative: 0.6 + Math.random()*0.3 }
  } else {
    sentiment = 'neutral'
    scores = { positive: 0.3, neutral: 0.45, negative: 0.25 }
  }

  const total = Object.values(scores).reduce((a, b) => a + b, 0)
  Object.keys(scores).forEach(k => scores[k] = scores[k] / total)

  renderResultado({ sentiment, confidenceScores: scores })
}
