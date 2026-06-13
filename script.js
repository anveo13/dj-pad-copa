let currentAudio = null;

const pads = document.querySelectorAll('.pad');

pads.forEach(pad => {

    pad.addEventListener('click', () => {

        const audioPath = pad.dataset.sound;

        // Se já existe um áudio tocando, para ele
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }

        // Cria e inicia o novo áudio
        currentAudio = new Audio(audioPath);
        currentAudio.play();

    });

});