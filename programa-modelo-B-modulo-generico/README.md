# Registro de temperatura del agua · Variante B (módulo adaptador genérico)

Temperatura bajo control · 6.º grado · Desafío 3+

Esta variante es para micro:bit V2 con un sensor sumergible DS18B20 conectado a P1 mediante un módulo adaptador genérico. Usa la extensión `github:bsiever/microbit-dstemp` y el registrador de datos de MakeCode.

Funciona igual que la variante A (Octopus EF04095):
- Mismos botones y señales.
- Mismas columnas: «Tiempo (min)» y «Temperatura (°C)».
- Mismo CSV, importable en «De los datos al gráfico».

La única diferencia es el bloque de lectura: `dstemp.celsius(P1)`. Si la extensión no logra leer el sensor, devuelve −Infinity. En ese caso, igual que con 85 °C o con un valor fuera de rango, el programa registra «sin dato» y muestra una cruz.

Requisitos que hay que comprobar con el módulo real:
- El sensor necesita una resistencia de 4,7 kΩ entre 3V y la línea de datos. Muchos módulos adaptadores ya la traen; revísenlo antes de conectar.
- Hay que verificar el orden de los cables del módulo: GND, 3V y señal a P1.

Estado: **sin prueba física**. No se comprobó todavía con la placa, el sensor y el adaptador reales.
