'use strict'

// Global variables

let gBackgroundCanvas
let gBackgroundCtx
let gForegoundCanvas
let gForegroundCtx

// Functions

function onInit() {
    gBackgroundCanvas = document.querySelector('.generator_canvas')
    gBackgroundCtx = gBackgroundCanvas.getContext('2d')

    gForegoundCanvas = document.querySelector('.second_layer_canvas')
    gForegroundCtx = gForegoundCanvas.getContext('2d')

    renderGallery()
    resizeCanvas()
    addListeners()

    window.addEventListener('resize', () => resizeCanvas())
}

function resizeCanvas() {
    const elCanvasContainer = document.querySelector('.generator_container')
    const width = (elCanvasContainer.clientWidth / 2)

    gBackgroundCanvas.width = width
    gForegoundCanvas.width = width

    if (gBackgroundCanvas.width === 0)
        gBackgroundCanvas.width = gForegoundCanvas.width = (document.documentElement.clientWidth / 2 - 8)

    renderMeme()
    setTimeout(() => renderMemeText(), 100)
}

function onNavClick(arg) {
    switch (arg) {
        case ("editor"):
            document.querySelector('.meme_gallery').classList.add('hidden')
            document.querySelector('.generator_container').classList.remove('hidden')
            break

        case ("gallery"):
            document.querySelector('.generator_container').classList.add('hidden')
            document.querySelector('.meme_gallery').classList.remove('hidden')
            break
    }

    editorReset()
}

function addListeners() {
    fontListener()
}