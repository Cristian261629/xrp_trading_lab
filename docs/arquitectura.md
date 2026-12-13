Arquitectura del sistema — XRP Trading Lab
1. Descripción general

XRP Trading Lab utiliza una arquitectura backend modular, organizada mediante separación de responsabilidades.

El objetivo es facilitar el mantenimiento, las pruebas y la incorporación de nuevas funcionalidades.

2. Tecnologías
Node.js: entorno de ejecución.
Express: framework backend.
Axios: cliente HTTP.
MongoDB: base de datos.
Mongoose: modelado de datos.
Binance Spot API: proveedor de información pública del mercado.

3. Organización del backend

src/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── market.controller.js
│
├── models/
│
├── routes/
│   ├── health.routes.js
│   └── market.routes.js
│
├── services/
│   └── binance.service.js
│
└── index.js

4. Responsabilidades
Config

Administra las conexiones y configuraciones externas.

Routes

Define los endpoints disponibles y conecta las solicitudes con sus controladores.

Controllers

Gestiona las solicitudes HTTP y prepara las respuestas.

Services

Contiene la lógica de comunicación con servicios externos, como Binance.

Models

Define las estructuras de datos que utilizaremos en MongoDB.

Index

Inicializa Express, registra los middleware, conecta las rutas y arranca el servidor.

5. Flujo de consulta del precio

Cliente HTTP
     |
     v
Express
     |
     v
market.routes.js
     |
     v
market.controller.js
     |
     v
binance.service.js
     |
     v
Binance Spot API
     |
     v
Respuesta JSON
     |
     v
Cliente HTTP

6. Endpoints implementados
Método	Endpoint	Descripción
GET	/api/health	Verifica el estado del servidor.
GET	/api/market/price	Consulta el precio de un activo.

Ejemplo:

GET /api/market/price?symbol=XRPUSDT

7. Evolución futura
Consulta de velas japonesas.
Almacenamiento de datos históricos.
Indicadores técnicos.
Motor de estrategias.
Backtesting.
Dashboard de análisis.

8. Consideraciones

La aplicación se encuentra en desarrollo. Las consultas actuales utilizan información pública de Binance y no ejecutan operaciones reales de compra o venta.