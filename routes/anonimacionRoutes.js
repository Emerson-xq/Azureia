const express = require('express')
const router = express.Router()
const { anonimizarTexto } = require('../services/anonimacion')

router.post('/analizar', async (req, res) => {
  try {
    const { texto } = req.body
    if (!texto) return res.status(400).json({ error: 'Falta el campo texto' })
    const resultado = await anonimizarTexto(texto)
    res.json(resultado)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

module.exports = router
