# Registro de temperatura del agua · Programa modelo

Temperatura bajo control · 6.º grado · Desafío 3+ «Laboratorio inteligente» (opcional)

Programa para micro:bit V2 con el sensor sumergible Octopus EF04095 (DS18B20) conectado a P1. Usa la extensión del fabricante `github:elecfreaks/pxt-ds18b20` y el registrador de datos de MakeCode.

- **Al encender:** queda en espera. No registra ni borra datos.
- **Botón A:** inicia una sola sesión. Toma la lectura del minuto 0 y después una cada 5 minutos (300 000 ms), calculadas desde el inicio.
- **Botón B:** detiene el registro sin borrar datos. En espera o con el registro detenido, muestra el estado.
- **A+B dos veces en menos de 5 s, solo en espera:** borrado completo del registro (tarea docente).
- **Columnas:** «Tiempo (min)» y «Temperatura (°C)», sin marca de tiempo.
- **Lecturas inválidas:** sensor ausente, 85 °C o fuera de rango. Se registra «sin dato» y la pantalla muestra una cruz.

Estado: **sin prueba física**. Ver la guía docente del recurso.
