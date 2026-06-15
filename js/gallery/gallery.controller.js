'use strict'

// Global Variables

let gGallery = []

// Functions

function renderGallery() {
    const elGallery = document.querySelector('.meme_gallery')

    if (!gGallery || gGallery.length === 0)
        createImageGallery()

    const galleryHTML = createGalleryHTML()
    elGallery.innerHTML = galleryHTML
}

function createGalleryHTML() {
    let galleryHTML = ``

    gGallery.map(({ src }) => {
        galleryHTML += `
            <img src="${src}" 
            class="gallery_image" 
            onclick="onGalleryImageClick('${src}')"/>
        `
    })

    return galleryHTML
}

function onGalleryImageClick(imgSource) {
    onNavClick("editor")

    gMeme.selectedImageSRC = imgSource
    renderMeme()
}