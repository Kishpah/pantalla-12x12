function dibujaPixel (color: string) {
    if (color == "." || color == "f") {
        // Negro
        strip.setPixelColor(0, neopixel.rgb(0, 0, 0))
        strip.shift(1)
    } else if (color == "1") {
        // Blanco
        strip.setPixelColor(0, neopixel.rgb(255, 255, 255))
        strip.shift(1)
    } else if (color == "2") {
        // Rojo
        strip.setPixelColor(0, neopixel.rgb(33, 33, 255))
        strip.shift(1)
    } else if (color == "3") {
        // Rosa
        strip.setPixelColor(0, neopixel.rgb(147, 186, 255))
        strip.shift(1)
    } else if (color == "4") {
        // Naranja
        strip.setPixelColor(0, neopixel.rgb(129, 53, 255))
        strip.shift(1)
    } else if (color == "5") {
        // Amarillo
        strip.setPixelColor(0, neopixel.rgb(246, 9, 255))
        strip.shift(1)
    } else if (color == "6") {
        // Teal
        strip.setPixelColor(0, neopixel.rgb(156, 163, 36))
        strip.shift(1)
    } else if (color == "7") {
        // Verde
        strip.setPixelColor(0, neopixel.rgb(220, 82, 120))
        strip.shift(1)
    } else if (color == "8") {
        // Azul
        strip.setPixelColor(0, neopixel.rgb(63, 173, 0))
        strip.shift(1)
    } else if (color == "9") {
        // Turquesa
        strip.setPixelColor(0, neopixel.rgb(242, 255, 135))
        strip.shift(1)
    } else if (color == "a") {
        // Morado
        strip.setPixelColor(0, neopixel.rgb(46, 197, 142))
        strip.shift(1)
    } else if (color == "b") {
        // Marrón
        strip.setPixelColor(0, neopixel.rgb(131, 159, 164))
        strip.shift(1)
    } else if (color == "c") {
        // Morado oscuro
        strip.setPixelColor(0, neopixel.rgb(64, 108, 92))
        strip.shift(1)
    } else if (color == "d") {
        // Rosa
        strip.setPixelColor(0, neopixel.rgb(205, 196, 229))
        strip.shift(1)
    } else if (color == "e") {
        // Marrón
        strip.setPixelColor(0, neopixel.rgb(70, 61, 145))
        strip.shift(1)
    }
}
function reverse (texto: string) {
    reversed = ""
    for (let index = 0; index <= texto.length; index++) {
        letra2 = texto.substr(texto.length - index, 1)
        reversed = "" + reversed + letra2
    }
    return reversed
}
function pintaImagen (texto: string) {
    linea = ""
    invertir = false
    for (let letra of texto) {
        if (lista_colores.indexOf(letra) != -1) {
            linea = "" + linea + letra
            if (linea.length == tamañoPantalla) {
                if (invertir) {
                    linea = reverse(linea)
                }
                invertir = !(invertir)
                for (let color of linea) {
                    dibujaPixel(color)
                }
                linea = ""
            }
        }
    }
    // El shield que tengo tiene 5 leds que se añaden a los de la tira. Tenemos que desplazar todo para saltarnos esos leds.
    strip.shift(4)
    strip.show()
}
input.onButtonPressed(Button.B, function () {
    SiguienteImagen()
})
function SiguienteImagen () {
    cont = cont + 2
    if (cont >= lista_imagenes.length) {
        cont = 0
    }
    img1 = cont
    img2 = cont + 1
}
let invertir = false
let linea = ""
let letra2 = ""
let reversed = ""
let lista_colores: string[] = []
let tamañoPantalla = 0
let img2 = 0
let img1 = 0
let cont = 0
let lista_imagenes: string[] = []
let strip: neopixel.Strip = null
strip = neopixel.create(DigitalPin.P0, 149, NeoPixelMode.RGB)
strip.showColor(neopixel.colors(NeoPixelColors.Black))
strip.setBrightness(255)
lista_imagenes = [
`
    . . . . . 5 5 . . . . . 
    . . . . . 7 7 . . . . . 
    . . . . 7 8 7 2 . . . . 
    . . . 7 7 7 7 7 7 . . . 
    . . . . 7 2 7 1 . . . . 
    . . . 7 8 7 7 7 7 . . . 
    . . 7 7 7 1 7 2 7 7 . . 
    . . . 7 7 7 7 7 7 . . . 
    . . 7 2 7 8 7 1 7 7 . . 
    . 7 7 7 7 7 7 7 8 7 7 . 
    . . . . . e e . . . . . 
    . . . . . e e . . . . . 
    `,
`
    . . . . . 5 5 . . . . . 
    . . . . . 7 2 . . . . . 
    . . . . 7 8 7 7 . . . . 
    . . . 7 1 7 7 8 7 . . . 
    . . . . 7 7 2 7 . . . . 
    . . . 7 7 7 7 7 7 . . . 
    . . 7 1 7 2 7 1 7 7 . . 
    . . . 7 8 7 7 7 7 . . . 
    . . 7 7 7 7 8 7 2 7 . . 
    . 7 7 2 7 1 7 7 7 7 7 . 
    . . . . . e e . . . . . 
    . . . . . e e . . . . . 
    `,
`
    . . . . . 2 2 2 2 . . . 
    . . . . 2 2 . . 1 . . . 
    . . . 2 2 2 2 . . . . . 
    . . . 2 2 2 2 . . . . . 
    . . 1 1 1 1 1 1 . . . . 
    . . 7 7 7 7 7 . . . . . 
    . . . 7 7 f 7 7 7 7 7 7 
    . . 7 7 7 7 7 . 1 . 1 . 
    . . . 7 7 7 7 . . . . . 
    . . 7 7 7 7 7 . . . . . 
    . 7 7 7 7 7 7 . . 7 . . 
    7 7 7 7 7 7 7 7 7 7 . . 
    `,
`
    . . . . . 2 2 2 2 . . . 
    . . . . 2 2 . . 1 . . . 
    . . . 2 2 2 2 . . . . . 
    . . . 2 2 2 2 . . . . . 
    . . 1 1 1 1 1 1 . 7 . . 
    . . 7 7 7 7 7 . 7 . . . 
    . . . 7 7 f 7 7 . . . . 
    . . 7 7 7 7 7 . 7 . . . 
    . . . 7 7 7 7 . . 7 . . 
    . . 7 7 7 7 7 . . . . . 
    . 7 7 7 7 7 7 . . 7 . . 
    7 7 7 7 7 7 7 7 7 7 . . 
    `,
`
    1 . . . . . . . . . . 1 
    . 1 . . . . . . . . 1 . 
    . . 1 . . . . . . 1 . . 
    . . . 1 . . . . 1 . . . 
    . . . . 1 d d 1 . . . . 
    . . . . . f f . . . . . 
    . . . . 2 2 2 2 . . . . 
    . . . 2 2 2 2 2 2 . . . 
    . . 2 2 2 2 2 2 2 2 . . 
    . . . 2 2 2 2 2 2 . . . 
    . . . . 2 2 2 2 . . . . 
    . . . . . . . . . . . . 
    `,
`
    1 . . . . . . . . . . 1 
    . 1 . . . . . . . . 1 . 
    . . 1 . . . . . . 1 . . 
    . . . 1 . . . . 1 . . . 
    . . . . 1 d d 1 . . . . 
    . . . . . f f . . . . . 
    . . . . 7 7 7 7 . . . . 
    . . . 7 7 7 7 7 7 . . . 
    . . 7 7 7 7 7 7 7 7 . . 
    . . . 7 7 7 7 7 7 . . . 
    . . . . 7 7 7 7 . . . . 
    . . . . . . . . . . . . 
    `,
`
    9 9 9 9 9 2 9 9 9 9 9 9 
    9 9 9 9 1 1 1 9 9 9 9 9 
    9 9 9 f f f f f f f 9 9 
    9 9 9 f 1 1 1 1 1 f 9 9 
    9 9 9 f 1 f 1 f 1 f 9 9 
    9 9 9 f 1 1 4 4 1 f 9 9 
    9 9 9 f 1 1 1 1 1 f 9 9 
    9 9 9 f 1 1 1 1 1 f 9 9 
    9 9 9 f 1 1 1 1 1 f 9 9 
    9 9 9 f f f f f f f 9 9 
    9 9 9 f f f 9 f f f 9 9 
    9 9 9 4 4 4 9 4 4 4 9 9 
    `,
`
    9 9 9 9 9 9 9 2 9 9 9 9 
    9 9 9 9 9 9 1 1 1 9 9 9 
    9 9 9 f f f f f f f 9 9 
    9 9 9 f 1 1 1 1 1 f 9 9 
    9 9 9 f 1 f 1 f 1 f 9 9 
    9 9 9 f 1 4 4 1 1 f 9 9 
    9 9 9 f 1 1 1 1 1 f 9 9 
    9 9 9 f 1 1 1 1 1 f 9 9 
    9 9 9 f 1 1 1 1 1 f 9 9 
    9 9 9 f f f f f f f 9 9 
    9 9 9 f f f 9 f f f 9 9 
    9 9 9 4 4 4 9 4 4 4 9 9 
    `,
`
    . . . . . . . . . . . . 
    . . 5 . . 5 . . 5 . 5 . 
    . . . . . . . . . . . . 
    . . . . . . . . 5 . 5 . 
    5 . 5 . . 5 . . . . . . 
    . . . . . . . 5 . . . 5 
    . . . . . . . . . . . . 
    5 . . 5 . . 5 . . 5 . . 
    . . . . . . . . . . . 5 
    . 5 . . . . . . . 5 . . 
    . . . . . 5 . 5 . . . . 
    . . . 5 . . . . . . . . 
    `,
`
    . 2 2 . . . . . . . . . 
    2 2 1 . . 5 . . 5 . 5 . 
    1 1 . . . . . e . . . . 
    d f . . . . . . f 2 . . 
    d d . . . 5 . . e . . . 
    2 2 2 . f e e e e . . 5 
    2 2 . d . f e e e . . . 
    e 5 . . . . e . e 5 . . 
    2 2 2 e . . . . . . . 5 
    e e e e . . . . . 5 . . 
    . . . . . 5 . 5 . . . . 
    . . . 5 . . . . . . . . 
    `,
`
    f f 2 2 f f f f 2 2 f f 
    f 2 2 2 2 f f 2 2 2 2 f 
    2 2 1 2 2 2 2 2 2 2 2 2 
    2 1 2 2 2 2 2 2 2 2 2 2 
    2 2 2 2 2 2 2 2 2 2 2 2 
    2 2 2 2 2 2 2 2 2 2 2 2 
    2 2 2 2 2 2 2 2 2 2 2 2 
    f 2 2 2 2 2 2 2 2 2 2 f 
    f f 2 2 2 2 2 2 2 2 f f 
    f f f 2 2 2 2 2 2 f f f 
    f f f f 2 2 2 2 f f f f 
    f f f f f 2 2 f f f f f 
    `,
`
    f f f f f f f f f f f f 
    f f 2 2 f f f f 2 2 f f 
    f 2 2 2 2 f f 2 2 2 2 f 
    f 2 2 1 2 2 2 2 2 2 2 f 
    f 2 1 2 2 2 2 2 2 2 2 f 
    f 2 2 2 2 2 2 2 2 2 2 f 
    f 2 2 2 2 2 2 2 2 2 2 f 
    f f 2 2 2 2 2 2 2 2 f f 
    f f f 2 2 2 2 2 2 f f f 
    f f f f 2 2 2 2 f f f f 
    f f f f f 2 2 f f f f f 
    f f f f f f f f f f f f 
    `,
`
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    `,
`
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 f 7 f 7 7 f f 7 7 f 7 
    7 f 7 f 7 f 7 7 f 7 f 7 
    7 f f f 7 f 7 7 f 7 f 7 
    7 f 7 f 7 f 7 7 f 7 7 7 
    7 f 7 f 7 7 f f 7 7 f 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    7 7 7 7 7 7 7 7 7 7 7 7 
    `,
`
    . . . 7 7 . . 7 7 . . . 
    . . . 7 . 7 7 . 7 . . . 
    . . . . 7 . . 7 . . . . 
    . . . . . 7 7 . . . . . 
    . . 2 2 7 7 7 7 2 2 . . 
    . . 2 7 2 7 7 2 7 2 . . 
    . . 2 2 2 7 7 2 2 2 . . 
    . . 7 7 7 7 7 7 7 7 . . 
    . . 7 7 7 7 7 7 7 7 . . 
    . . 2 2 2 7 7 2 2 2 . . 
    . . 2 2 2 7 7 2 2 2 . . 
    . . 2 2 2 7 7 2 2 2 . . 
    `,
`
    . . . 7 7 . . 7 7 . . 5 
    . 5 . 7 . 7 7 . 7 5 . . 
    . . . . 7 . . 7 . . . . 
    5 . . 5 . 7 7 . . . 5 . 
    . . 2 2 7 7 7 7 2 2 . . 
    . 5 2 7 2 7 7 2 7 2 . . 
    5 . 2 2 2 7 7 2 2 2 . 5 
    . . 7 7 7 7 7 7 7 7 . . 
    5 . 7 7 7 7 7 7 7 7 . . 
    . . 2 2 2 7 7 2 2 2 . 5 
    5 . 2 2 2 7 7 2 2 2 . . 
    . 5 2 2 2 7 7 2 2 2 5 . 
    `,
`
    . . . 8 8 . . 8 8 . . . 
    . . . 8 . 8 8 . 8 . . . 
    . . . . 8 . . 8 . . . . 
    . . . . . 8 8 . . . . . 
    . . 5 5 8 8 8 8 5 5 . . 
    . . 5 8 5 8 8 5 8 5 . . 
    . . 5 5 5 8 8 5 5 5 . . 
    . . 8 8 8 8 8 8 8 8 . . 
    . . 8 8 8 8 8 8 8 8 . . 
    . . 5 5 5 8 8 5 5 5 . . 
    . . 5 5 5 8 8 5 5 5 . . 
    . . 5 5 5 8 8 5 5 5 . . 
    `,
`
    . . . 8 8 . 2 8 8 . . . 
    . 2 . 8 . 8 8 . 8 . 2 . 
    . . . . 8 2 . 8 . . . . 
    2 . . 2 . 8 8 . 2 . 2 2 
    . . 5 5 8 8 8 8 5 5 . . 
    2 . 5 8 5 8 8 5 8 5 2 . 
    . . 5 5 5 8 8 5 5 5 . 2 
    . 2 8 8 8 8 8 8 8 8 . . 
    . . 8 8 8 8 8 8 8 8 . 2 
    . . 5 5 5 8 8 5 5 5 . . 
    2 . 5 5 5 8 8 5 5 5 . 2 
    . 2 5 5 5 8 8 5 5 5 2 . 
    `,
`
    4 4 4 4 4 4 4 4 4 4 4 4 
    4 4 4 4 4 4 4 4 4 4 4 4 
    4 4 4 4 4 4 4 4 4 4 4 4 
    4 4 4 4 4 4 1 4 1 4 4 4 
    4 4 4 4 4 4 4 1 1 4 4 4 
    4 4 4 4 4 4 e 1 4 4 4 4 
    4 4 4 4 4 4 4 f e e 4 4 
    4 e 4 4 4 4 4 e e e 4 4 
    4 4 e e e e e e 4 4 4 4 
    4 4 e e e e e e 4 4 4 4 
    4 4 e e 4 4 e e 4 4 4 4 
    4 4 e e 4 4 e e 4 4 4 4 
    `,
`
    4 4 4 4 4 4 4 4 4 4 4 4 
    4 4 4 4 4 4 4 4 4 4 4 4 
    4 4 4 4 4 4 4 4 4 4 4 4 
    4 4 4 4 4 4 1 4 1 4 4 4 
    4 4 4 4 4 4 4 1 1 4 4 4 
    4 4 4 4 4 4 e 1 4 4 4 4 
    4 4 4 4 4 4 4 f e 2 4 4 
    4 e 4 4 4 4 4 e e e 4 4 
    4 4 e e e e e e 4 4 4 4 
    4 4 e e e e e e 4 4 4 4 
    4 4 e e 4 4 e e 4 4 4 4 
    4 4 e e 4 4 e e 4 4 4 4 
    `,
`
    . . . . . e e e e e . . 
    . . . . e e . . . e . . 
    . e . . e e . . b b b . 
    . . e . e e . e b b b . 
    . . . e e e e . b b b . 
    . . . . e e . . . . . . 
    . . e . e e . e . . . . 
    . e . e e e e . e . . . 
    e . . . e e . . . e . . 
    e . . . e e . . . e . . 
    . . . . e e . . . . . . 
    . . . e e e e . . . . . 
    `,
`
    . . . . . e e e e e . . 
    . . . . e e . . . e . . 
    . e . . e e . . 5 5 5 . 
    . . e . e e . e 5 5 5 . 
    . . . e e e e . 5 5 5 . 
    . . . . e e . . . . . . 
    . . e . e e . e . . . . 
    . e . e e e e . e . . . 
    e . . . e e . . . e . . 
    e . . . e e . . . e . . 
    . . . . e e . . . . . . 
    . . . e e e e . . . . . 
    `,
`
    c c c c c c c c c c c c 
    c c c c c c c c c c c c 
    c c c c 2 2 2 1 c c c c 
    c c c 2 2 2 1 2 2 c c c 
    c c c 2 2 c 2 2 2 c c c 
    c c c 2 1 c 2 2 1 c c c 
    c c c c c c 2 1 2 c c c 
    c c c c c c 1 2 2 c c c 
    c c c c c c 2 2 2 c c c 
    c c c c c c 2 2 1 c c c 
    c c c c c c 2 1 2 c c c 
    c c c c c c 1 2 2 c c c 
    `,
`
    c c c c c c c c c c c c 
    c c c c c c c c c c c c 
    c c c c 2 1 2 2 c c c c 
    c c c 1 2 2 1 2 2 c c c 
    c c c 2 1 c 2 1 2 c c c 
    c c c 2 2 c 2 2 1 c c c 
    c c c c c c 1 2 2 c c c 
    c c c c c c 2 1 2 c c c 
    c c c c c c 2 2 1 c c c 
    c c c c c c 1 2 2 c c c 
    c c c c c c 2 1 2 c c c 
    c c c c c c 2 2 1 c c c 
    `,
`
    . . . 3 3 . . 3 3 . . . 
    . . . 3 . 3 3 . 3 . . . 
    . . . . 3 . . 3 . . . . 
    . . . . . 3 3 . . . . . 
    . . 6 6 3 3 3 3 6 6 . . 
    . . 6 3 6 3 3 6 3 6 . . 
    . . 6 6 6 3 3 6 6 6 . . 
    . . 3 3 3 3 3 3 3 3 . . 
    . . 3 3 3 3 3 3 3 3 . . 
    . . 6 6 6 3 3 6 6 6 . . 
    . . 6 6 6 3 3 6 6 6 . . 
    . . 6 6 6 3 3 6 6 6 . . 
    `,
`
    . e . 3 3 . . 3 3 . e . 
    . . . 3 e 3 3 . 3 . . . 
    . . . . 3 . . 3 . . e . 
    . e . e . 3 3 . e . e . 
    . . 6 6 3 3 3 3 6 6 . . 
    . . 6 3 6 3 3 6 3 6 . . 
    e . 6 6 6 3 3 6 6 6 . e 
    . . 3 3 3 3 3 3 3 3 . . 
    . e 3 3 3 3 3 3 3 3 . . 
    . . 6 6 6 3 3 6 6 6 e e 
    e . 6 6 6 3 3 6 6 6 . . 
    . . 6 6 6 3 3 6 6 6 . e 
    `,
`
    b b b b b 3 b b 4 4 4 b 
    b b b b 7 7 7 b 4 4 4 b 
    b b b 1 1 1 1 1 4 4 4 b 
    b e 1 1 1 1 1 1 1 e b b 
    e b 1 1 f 1 f 1 1 e b b 
    b e 1 1 4 4 1 1 1 e b b 
    e b b 7 2 7 2 7 b e b b 
    b e 1 1 7 1 1 1 1 e b b 
    b 1 1 1 2 1 1 1 1 1 b b 
    b 1 1 1 1 1 1 1 1 1 b b 
    b 1 1 1 1 1 1 1 1 1 b b 
    b b 1 1 1 1 1 1 1 e b b 
    `,
`
    b b b b b 3 b b 4 4 4 b 
    b b b b 7 7 7 b 4 4 4 b 
    b b b 1 1 1 1 1 4 4 4 b 
    b e 1 1 1 1 1 1 1 e b b 
    e b 1 1 f 1 f 1 1 e b b 
    b e 1 1 1 4 4 1 1 e b b 
    e b b 2 7 2 7 2 b e b b 
    b e 1 1 1 7 1 1 1 e b b 
    b 1 1 1 1 2 1 1 1 1 b b 
    b 1 1 1 1 1 1 1 1 1 b b 
    b 1 1 1 1 1 1 1 1 1 b b 
    b b 1 1 1 1 1 1 1 e b b 
    `,
`
    c c c c c 2 2 2 2 1 1 c 
    c c c c 2 2 2 2 c 1 1 c 
    c c c 2 2 2 2 2 2 c c c 
    c c 2 2 2 2 2 2 2 2 c c 
    c c d d d d d d d d c c 
    c c d 4 4 4 4 4 4 d c c 
    c c d 4 f 4 4 f 4 d c c 
    c c d 4 4 4 4 4 4 d c c 
    c c d 4 d d d d 4 d c c 
    c c d d d 3 3 d d d c c 
    c c c d d d d d d c c c 
    c c c c d d d d c c c c 
    `,
`
    c c c c c 2 2 2 c c c c 
    c c c c 2 2 2 2 2 1 1 c 
    c c c 2 2 2 2 2 2 1 1 c 
    c c 2 2 2 2 2 2 2 2 c c 
    c c d d d d d d d d c c 
    c c d 4 4 4 4 4 4 d c c 
    c c d 4 f 4 4 f 4 d c c 
    c c d 4 4 4 4 4 4 d c c 
    c c d 4 d d d d 4 d c c 
    c c d d d 3 3 d d d c c 
    c c c d d 3 3 d d c c c 
    c c c c d d d d c c c c 
    `,
`
    f f f f f f f f f f f f 
    f f f f 5 5 5 f f f f f 
    f f f f 5 f 5 f f f f f 
    f f f 5 5 5 5 f f f f f 
    f f 5 1 5 5 5 5 f f f f 
    f 5 5 5 5 5 5 5 5 f f f 
    f 5 5 f f f 5 5 5 f f f 
    f 5 5 f f f 5 5 5 f f f 
    f 5 5 5 f 5 5 5 5 f f f 
    f f 5 f 5 5 5 5 f f f f 
    f f f f 5 5 5 f f f f f 
    f f f f f f f f f f f f 
    `,
`
    f f f f f f f f f f f f 
    f f f f f 5 5 5 f f f f 
    f f f f f 5 f 5 f f f f 
    f f f f f 5 5 5 5 f f f 
    f f f f 5 5 5 5 1 5 f f 
    f f f 5 5 5 5 5 5 5 5 f 
    f f f 5 5 5 f f f 5 5 f 
    f f f 5 5 5 f f f 5 5 f 
    f f f 5 5 5 5 f 5 5 5 f 
    f f f f 5 5 5 5 f 5 f f 
    f f f f f 5 5 5 f f f f 
    f f f f f f f f f f f f 
    `,
`
    b b b b b b b b b b b b 
    b b b b 9 b 9 b b b b b 
    b b b b b 9 b b b b b b 
    9 b 9 b 9 9 9 b 9 b 9 b 
    b 9 9 b b 9 b b 9 9 b b 
    9 b b 9 9 9 9 9 b b 9 b 
    b b b b 9 b 9 b b b b b 
    9 b b 9 9 9 9 9 b b 9 b 
    b 9 9 b b 9 b b 9 9 b b 
    9 b 9 b 9 9 9 b 9 b 9 b 
    b b b b b 9 b b b b b b 
    b b b b 9 b 9 b b b b b 
    `,
`
    b b b b b 9 b 9 b b b b 
    b b b b b b 9 b b b b b 
    b 9 b 9 b 9 9 9 b 9 b 9 
    b b 9 9 b b 9 b b 9 9 b 
    b 9 b b 9 9 9 9 9 b b 9 
    b b b b b 9 b 9 b b b b 
    b 9 b b 9 9 9 9 9 b b 9 
    b b 9 9 b b 9 b b 9 9 b 
    b 9 b 9 b 9 9 9 b 9 b 9 
    b b b b b b 9 b b b b b 
    b b b b b 9 b 9 b b b b 
    b b b b b b b b b b b b 
    `
]
cont = 0
img1 = cont
img2 = cont + 1
tamañoPantalla = 12
lista_colores = [
"0",
"1",
"2",
"3",
"4",
"5",
"6",
"7",
"8",
"9",
"a",
"b",
"c",
"d",
"e",
"f",
"."
]
basic.forever(function () {
    for (let index = 0; index < 5; index++) {
        pintaImagen(lista_imagenes[img1])
        basic.pause(700)
        pintaImagen(lista_imagenes[img2])
        basic.pause(700)
    }
    SiguienteImagen()
})
