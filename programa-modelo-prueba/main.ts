// VERSIÓN DE PRUEBA (intervalo de 30 s) · NO USAR EN EL ENSAYO
// Temperatura bajo control · Desafío 3+ · Programa modelo de registro
// micro:bit V2 + sensor sumergible Octopus EF04095 (DS18B20) conectado a P1
// A: inicia una sola sesión (minuto 0 y luego cada 30 segundos)
// B: detiene el registro sin borrar datos (en espera o detenido, muestra el estado)
// A+B dos veces seguidas, solo en espera: borrado completo del registro (tarea docente)
let INTERVALO_MS = 30000
let estado = 0
let inicio = 0
let proxima = 0
let pedidoBorrado = 0
let lleno = false
// estado: 0 = espera, 1 = registrando, 2 = detenido
function mostrarEspera () {
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(800)
    basic.clearScreen()
}
function mostrarFin () {
    basic.showIcon(IconNames.Square)
    basic.pause(1500)
    basic.clearScreen()
}
function mostrarError () {
    basic.showIcon(IconNames.No)
    basic.pause(1000)
    basic.clearScreen()
}
// Pulso de reinicio del bus 1-Wire: el sensor responde bajando la línea
function sensorPresente () {
    pins.digitalWritePin(DigitalPin.P1, 0)
    control.waitMicros(600)
    pins.digitalWritePin(DigitalPin.P1, 1)
    control.waitMicros(30)
    let respuesta = pins.digitalReadPin(DigitalPin.P1)
    control.waitMicros(600)
    return respuesta == 0
}
function medir () {
    let minutos = Math.round((control.millis() - inicio) / 600) / 100
    let valida = false
    let temperatura = 0
    if (sensorPresente()) {
        temperatura = DS18B20.Ds18b20Temp(DigitalPin.P1, DS18B20.ValType.DS18B20_temperature_C)
        // 85 °C es el valor de arranque del sensor: indica una lectura fallida
        valida = temperatura > -10 && temperatura < 70 && temperatura != 85
    }
    if (valida) {
        datalogger.log(
        datalogger.createCV("Tiempo (min)", minutos),
        datalogger.createCV("Temperatura (°C)", Math.round(temperatura * 100) / 100)
        )
        led.plot(2, 2)
        basic.pause(200)
        led.unplot(2, 2)
    } else {
        // No se inventa un valor: la fila queda marcada para revisar
        datalogger.log(
        datalogger.createCV("Tiempo (min)", minutos),
        datalogger.createCV("Temperatura (°C)", "sin dato")
        )
        mostrarError()
    }
}
input.onButtonPressed(Button.A, function () {
    if (estado == 0 && !(lleno)) {
        estado = 1
        inicio = control.millis()
        proxima = inicio
        basic.showIcon(IconNames.Yes)
        basic.pause(600)
        basic.clearScreen()
    } else if (estado == 2) {
        mostrarFin()
    }
})
input.onButtonPressed(Button.B, function () {
    if (estado == 1) {
        estado = 2
        mostrarFin()
    } else if (estado == 0) {
        mostrarEspera()
    } else {
        mostrarFin()
    }
})
input.onButtonPressed(Button.AB, function () {
    if (estado == 0) {
        if (pedidoBorrado > 0 && control.millis() - pedidoBorrado < 5000) {
            datalogger.deleteLog(datalogger.DeleteType.Full)
            datalogger.setColumnTitles("Tiempo (min)", "Temperatura (°C)")
            pedidoBorrado = 0
            lleno = false
            basic.showIcon(IconNames.Yes)
            basic.pause(1000)
            basic.clearScreen()
        } else {
            pedidoBorrado = control.millis()
            basic.showString("?")
            basic.pause(500)
            basic.clearScreen()
        }
    }
})
datalogger.onLogFull(function () {
    lleno = true
    estado = 2
    basic.showIcon(IconNames.Sad)
    basic.pause(2000)
    basic.clearScreen()
})
datalogger.includeTimestamp(FlashLogTimeStampFormat.None)
datalogger.mirrorToSerial(false)
datalogger.setColumnTitles("Tiempo (min)", "Temperatura (°C)")
mostrarEspera()
basic.forever(function () {
    if (estado == 1 && control.millis() >= proxima) {
        medir()
        // La próxima lectura se calcula desde el inicio: la demora de lectura no se acumula
        proxima = inicio + (Math.floor((control.millis() - inicio) / INTERVALO_MS) + 1) * INTERVALO_MS
    }
    basic.pause(50)
})
