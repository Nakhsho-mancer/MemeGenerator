'use strict'

function createImageGallery() {
    for (var i = 1; i <= 25; i++) {
        const imageObject = {
            src: `img/meme-imgs/${i}.jpg`
        }
        
        gGallery.push(imageObject);
    }
}