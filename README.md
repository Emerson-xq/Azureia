# Azure IA — Servicios Cognitivos

Aplicación Node.js + Express que integra múltiples servicios de **Azure AI** con una interfaz web moderna.

## Servicios incluidos

| Módulo | Endpoint | Servicio Azure |
|---|---|---|
| Análisis de Contenido | `POST /api/analisis/analizar` | Computer Vision v3.2 |
| Análisis de Imagen | `POST /api/imagen/analizar` | Computer Vision v3.2 |
| OCR | `POST /api/ocr/analizar` | Computer Vision Read |
| Sentimientos | `POST /api/sentimientos/analizar` | Language / Sentiment |
| Resumen | `POST /api/resumen/analizar` | Language / Summarization |
| Detección de Entidades | `POST /api/deteccion/analizar` | Language / NER |
| Extracción de Frases | `POST /api/extraccion/analizar` | Language / KeyPhrase |
| Anonimación (PII) | `POST /api/anonimacion/analizar` | Language / PII |
| Preguntas & Respuestas | `POST /api/preguntas/analizar` | Language / QnA |

## Requisitos

- Node.js 18+
- Cuenta de Azure con recurso de **Azure AI Services** (multi-servicio) activo

## Instalación

```bash
git clone <repo>
cd azure-ia
npm install
cp .env.example .env
# Edita .env con tus credenciales de Azure
npm start
```

Abre `http://localhost:3000` en el navegador.

## Configuración (.env)

```
AZURE_KEY=tu_clave_de_azure
AZURE_ENDPOINT=https://tu-recurso.services.ai.azure.com/
```

Las claves las encuentras en **Azure Portal → tu recurso → Claves y punto de conexión**.

## Estructura del proyecto

```
azure-ia/
├── server.js              # Entrada principal Express
├── .env.example           # Plantilla de variables de entorno
├── routes/                # Routers por servicio
│   ├── analisisRoutes.js
│   ├── imageRoutes.js
│   ├── ocrRoutes.js
│   ├── sentimientosRoutes.js
│   ├── resumenRoutes.js
│   ├── deteccionRoutes.js
│   ├── extraccionRoutes.js
│   ├── anonimacionRoutes.js
│   └── preguntasRoutes.js
├── services/              # Lógica de llamadas a Azure
│   ├── analisis.js
│   ├── imagen.js
│   ├── ocr.js
│   ├── sentimientos.js
│   ├── resumen.js
│   ├── deteccion.js
│   ├── extraccion.js
│   ├── anonimacion.js
│   └── preguntas.js
└── public/                # Frontend estático
    ├── index.html
    ├── shared.css
    ├── analisis/
    ├── imagen/
    ├── ocr/
    ├── sentimientos/
    ├── resumen/
    ├── deteccion/
    ├── extraccion/
    ├── anonimacion/
    └── preguntas/
```
