const express = require('express')
const router = express.Router()
const { resumirTexto } = require('../services/resumen')

router.post('/analizar', async (req, res) => {
  try {
    const { texto, cantidadFrases } = req.body
    if (!texto) return res.status(400).json({ error: 'Falta el campo texto' })
    const resultado = await resumirTexto(texto, cantidadFrases || 3)
    res.json(resultado)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

module.exports = router
