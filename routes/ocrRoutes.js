const express = require('express')
const router = express.Router()
const { leerTexto } = require('../services/ocr')

router.post('/analizar', async (req, res) => {
  try {
    const { imageURL } = req.body
    if (!imageURL) return res.status(400).json({ error: 'Falta el campo imageURL' })
    const resultado = await leerTexto(imageURL)
    res.json(resultado)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

module.exports = router
