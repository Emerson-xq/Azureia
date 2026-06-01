const express = require('express')
const router = express.Router()
const { analizarSentimientos } = require('../services/sentimientos')

router.post('/analizar', async (req, res) => {
  try {
    const { texto } = req.body
    if (!texto) return res.status(400).json({ error: 'Falta el campo texto' })
    const resultado = await analizarSentimientos(texto)
    res.json(resultado)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

module.exports = router
