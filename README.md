# Prueba Cafetería Nanacao (Node.js + Express) — MVC + Tests (Jest/Supertest)

API REST para gestión de cafés, desarrollada con **Node.js**, **Express** y **arquitectura MVC**. Incluye **tests automatizados** con **Jest** y **Supertest**.

> Nota: `npm audit` puede mostrar vulnerabilidades **transitivas** asociadas a dependencias internas de Jest (p. ej. `glob/minimatch`). Esto **no afecta el runtime de producción** del servidor (solo herramientas de testing). Se mantiene Jest por compatibilidad y estabilidad de la prueba.

---

## Requisitos

- Node.js **18+** (recomendado)  
- npm **8+**

Verifica versiones:

```bash
node -v
npm -v
```

---

## Instalación (paso a paso)

1) **Clona o copia** este proyecto en una carpeta local.

2) Abre la terminal en la raíz del proyecto (donde está `package.json`).

3) Instala dependencias:

```bash
npm install
```

---

## Levantar el servidor

### Modo normal
```bash
npm start
```

### Modo desarrollo (reinicio automático)
```bash
npm run dev
```

Por defecto el servidor queda en:

- **http://localhost:3000**

> Si quieres cambiar el puerto, revisa `src/server.js` (variable `PORT`) o agrega un `.env` si tu implementación lo soporta.

---

## Endpoints

### GET /cafes
- Retorna todos los cafés

```bash
curl http://localhost:3000/cafes
```

### POST /cafes
- Crea un café nuevo
- Body JSON ejemplo:

```json
{
  "id": 10,
  "nombre": "Latte"
}
```

```bash
curl -X POST http://localhost:3000/cafes \
  -H "Content-Type: application/json" \
  -d "{\"id\":10,\"nombre\":\"Latte\"}"
```

### PUT /cafes/:id
- Actualiza un café existente
- **Regla importante**: si `:id` **no coincide** con `body.id` → **400**

```bash
curl -X PUT http://localhost:3000/cafes/10 \
  -H "Content-Type: application/json" \
  -d "{\"id\":10,\"nombre\":\"Latte V2\"}"
```

### DELETE /cafes/:id
- Elimina un café
- En la prueba se valida que al intentar borrar un id inexistente retorne **404**
- Incluye header `Authorization` (simula una autorización simple)

```bash
curl -X DELETE http://localhost:3000/cafes/999 \
  -H "Authorization: token"
```

---

## Ejecutar los tests (paso a paso)

Los tests están en `tests/` y se ejecutan con Jest + Supertest.

### 1) Instalar dependencias (si no lo hiciste)
```bash
npm install
```

### 2) Ejecutar suite de tests
```bash
npm test
```

Esto ejecuta Jest con:

- `--runInBand` (serial, más estable en entornos de prueba)
- `--forceExit` (cierra el proceso si queda algún handle abierto)

### 3) Ver detalle de los tests (modo verbose)
Si quieres más detalle al correr:

```bash
npx jest --verbose
```

### 4) Ejecutar solo un archivo de tests
```bash
npx jest tests/cafes.spec.js
```

---

## Casos validados por los tests (lo exigido por la prueba)

1. **GET /cafes** retorna:
   - status **200**
   - un **Array**
   - con **al menos 1 objeto**

2. **DELETE /cafes/:id** con ID inexistente retorna:
   - status **404**
   - (incluyendo header Authorization)

3. **POST /cafes**:
   - agrega un café
   - retorna **201**

4. **PUT /cafes/:id**:
   - si `params.id` ≠ `body.id` retorna **400**

---

## Estructura del proyecto (MVC)

```
src/
  app.js                 # instancia express + middlewares + routes
  server.js              # arranque del servidor
  routes/
    cafes.routes.js      # definición de endpoints
  controllers/
    cafes.controller.js  # lógica de request/response
  models/
    cafes.model.js       # acceso a datos (JSON) + utilidades para tests
  data/
    cafes.json           # data base (persistencia simple)
tests/
  cafes.spec.js          # pruebas Jest/Supertest
```

---

## Scripts disponibles

- `npm start` → levanta servidor (node)
- `npm run dev` → levanta servidor (nodemon)
- `npm test` → ejecuta tests (jest)

---

## Notas de troubleshooting

### Puerto ocupado (EADDRINUSE)
Cambia el puerto o detén el proceso que lo está usando.

### Jest se queda “colgado”
Normalmente es porque quedó un server abierto. En este proyecto se usa `--forceExit` para evitarlo.  
Si quieres depurar handles:

```bash
npx jest --detectOpenHandles
```

---

## Autor
Proyecto desarrollado para evaluación **Cafetería Nanacao** (Node + Express + Jest).
