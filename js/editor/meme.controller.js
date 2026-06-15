'use strict'

// Global Variables

let gMeme = {
    selectedImageSRC: '',
    selectedLineIdx: 0,
    line: [
        {
            text: '',
            size: 40,
            color: '#000000',
            font: 'Ariel',
        }
    ]
}


// Functions

function renderMeme() {
    if (gMeme.selectedImageSRC === '') return

    const elImg = new Image()
    elImg.src = gMeme.selectedImageSRC

    elImg.onload = () =>
        loadImageToCanvas(elImg)
}

function loadImageToCanvas(image) {
    gBackgroundCanvas.height = (image.naturalHeight / image.naturalWidth) * gBackgroundCanvas.width
    gForegoundCanvas.height = gBackgroundCanvas.height

    gForegroundCtx.clearRect(0, 0, gForegoundCanvas.width, gForegoundCanvas.height)
    gBackgroundCtx.drawImage(image, 0, 0, gBackgroundCanvas.width, gBackgroundCanvas.height)
}

function editorReset() {
    resetMemeParam()
    resetEditorDOM()

    gForegroundCtx.clearRect(0, 0, gForegoundCanvas.width, gForegoundCanvas.height)
}

function resetEditorDOM() {
    const elTextInput = document.getElementById('meme-text')
    const elTextColor = document.getElementById('text_color')
    const elFontAriel = document.getElementById('Ariel')
    const elFontFieldset = document.querySelector('.font_fieldset')
    const elFontToggle = document.querySelector('.font_toggle')

    elTextInput.value = ''
    elTextColor.value = '#000000'
    elFontAriel.checked = true
    elFontFieldset.classList.add('hidden')
    elFontToggle.textContent = 'Font ▾'
}

function onTextChange(txt) {
    if (!gMeme.selectedImageSRC) return

    gMeme.line[gMeme.selectedLineIdx].text = txt

    renderMemeText()
}

function renderMemeText() {
    const x = gBackgroundCanvas.width / 2
    const y = gBackgroundCanvas.height - (gBackgroundCanvas.height * 4 / 5)

    gForegroundCtx.clearRect(0, 0, gForegoundCanvas.width, gForegoundCanvas.height)
    gForegroundCtx.lineWidth = 1
    gForegroundCtx.fillStyle = gMeme.line[gMeme.selectedLineIdx].color
    gForegroundCtx.font = `${gMeme.line[gMeme.selectedLineIdx].size}px ${gMeme.line[gMeme.selectedLineIdx].font}`

    gForegroundCtx.textAlign = 'center'
    gForegroundCtx.fillText(gMeme.line[gMeme.selectedLineIdx].text, x, y)
}

function onFontSize(arg) {
    var change = (arg ? 5 : -5)

    gMeme.line[gMeme.selectedLineIdx].size += change

    renderMemeText()
}

function onColorChange(color) {
    gMeme.line[gMeme.selectedLineIdx].color = color

    renderMemeText()
}

function onDownloadMeme(elLink) {
    const downloadableCanvas = document.createElement('canvas')
    const dwnldCtx = downloadableCanvas.getContext('2d')

    downloadableCanvas.width = gBackgroundCanvas.width
    downloadableCanvas.height = gBackgroundCanvas.height

    dwnldCtx.drawImage(gBackgroundCanvas, 0, 0)
    dwnldCtx.drawImage(gForegoundCanvas, 0, 0)

    const dataURL = downloadableCanvas.toDataURL()

    elLink.href = dataURL

    setTimeout(() =>
        downloadableCanvas.remove()
        , 100)
}

function onFontBtn() {
    const elFontFieldset = document.querySelector('.font_fieldset')

    elFontFieldset.classList.toggle('hidden')
}

function fontListener() {
    const elFontRadio = document.querySelectorAll('input[name="text_font"]')
    const elFontFieldset = document.querySelector('.font_fieldset')
    const elFontToggle = document.querySelector('.font_toggle')

    elFontRadio.forEach(fontOpt => {
        fontOpt.addEventListener('change', (event) => {
            gMeme.line[gMeme.selectedLineIdx].font = event.target.value
            elFontFieldset.classList.add('hidden')
            renderMemeText()
        })
    });
}