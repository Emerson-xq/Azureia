const express = require('express')
const router = express.Router()
const { responderPregunta } = require('../services/preguntas')

router.post('/analizar', async (req, res) => {
  try {
    const { contexto, pregunta } = req.body
    if (!contexto || !pregunta) return res.status(400).json({ error: 'Faltan los campos contexto y pregunta' })
    const resultado = await responderPregunta(contexto, pregunta)
    res.json(resultado)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

module.exports = router
