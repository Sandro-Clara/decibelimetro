// Botão A: inicia a contagem regressiva e as medições
input.onButtonPressed(Button.A, function () {
    if (prontoParaIniciar && !(iniciando) && !(iniciado)) {
        prontoParaIniciar = false
        iniciando = true
        serial.writeLine("")
        serial.writeLine("COMANDO DE INICIO RECEBIDO")
        serial.writeLine("Contagem regressiva iniciada...")
        // Número 3 com bip
        basic.showNumber(3)
        music.ringTone(784)
        basic.pause(300)
        music.stopAllSounds()
        basic.pause(700)
        // Número 2 com bip
        basic.showNumber(2)
        music.ringTone(784)
        basic.pause(300)
        music.stopAllSounds()
        basic.pause(700)
        // Número 1 com bip
        basic.showNumber(1)
        music.ringTone(784)
        basic.pause(300)
        music.stopAllSounds()
        basic.pause(700)
        // Marca o início das medições
        basic.clearScreen()
        serial.writeLine("INICIO_DOS_DADOS")
        iniciado = true
        iniciando = false
    }
})
// Botões A+B: reinicia completamente o micro:bit
input.onButtonPressed(Button.AB, function () {
    iniciado = false
    iniciando = true
    prontoParaIniciar = false
    serial.writeLine("")
    serial.writeLine("REINICIANDO O DECIBELIMETRO...")
    music.ringTone(1047)
    basic.showString("R")
    music.stopAllSounds()
    control.reset()
})
let ondaInversa = 0
let nivelDeSom = 0
let iniciado = false
let iniciando = false
let prontoParaIniciar = false
// Comunicação serial pelo cabo USB
serial.redirectToUSB()
// Configura o alto-falante interno do micro:bit V2
music.setBuiltInSpeakerEnabled(true)
music.setVolume(255)
// Aguarda o computador reconhecer a conexão
basic.clearScreen()
basic.pause(5000)
// Informações compactas para permanecerem visíveis
serial.writeLine("STATUS: PRONTO E AGUARDANDO")
serial.writeLine("Botao A: iniciar | A+B: reiniciar")
serial.writeLine("PROJETO DECIBELIMETRO")
serial.writeLine("Prof. Matematica: Gisele do Livramento")
serial.writeLine("Prof. Laboratorio Maker: Sandro Clara")
// Libera o início e entra no modo de espera
prontoParaIniciar = true
basic.clearScreen()
// Controle das medições e da seta indicativa
basic.forever(function () {
    if (iniciado) {
        // Mede o nível sonoro
        nivelDeSom = input.soundLevel()
        // Produz a onda negativa
        ondaInversa = nivelDeSom * -1
        // Envia os dois valores para o gráfico
        serial.writeLine("" + nivelDeSom + "," + ondaInversa)
        // Representa o nível sonoro nos LEDs
        led.plotBarGraph(
        nivelDeSom,
        255
        )
        // Dez medições por segundo
        basic.pause(100)
    } else if (prontoParaIniciar && !(iniciando)) {
        // Mostra uma seta apontando para o botão A
        basic.showArrow(ArrowNames.West)
        // Apaga a seta para produzir o efeito de piscar
        if (prontoParaIniciar && !(iniciando) && !(iniciado)) {
            basic.pause(300)
            basic.clearScreen()
            basic.pause(300)
        }
    } else {
        // Evita que o programa fique executando sem pausa
        basic.pause(50)
    }
})
