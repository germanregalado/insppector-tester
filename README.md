# insppector-tester

Calculadora web pequeña (HTML + CSS + JavaScript, sin dependencias). Sirve como repo de prueba para el análisis de repositorios y el monitoreo de cambios.

## Uso

Abre `index.html` en el navegador, o sírvelo localmente:

```bash
npx serve .
```

## Tests

Requiere Node 18 o superior:

```bash
npm test
```

## Estructura

| Archivo | Qué hace |
|---|---|
| `calculator.js` | Lógica pura (suma, resta, multiplicación, división, porcentaje) |
| `app.js` | Conecta los botones con la lógica |
| `index.html` / `style.css` | Interfaz |
| `calculator.test.js` | Tests con `node:test` |

## Ideas para generar cambios de prueba

- Añadir una operación nueva (potencia, raíz cuadrada) en `calculator.js`.
- Cambiar colores en `style.css`.
- Añadir soporte de teclado en `app.js`.
