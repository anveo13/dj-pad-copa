const pads = document.querySelectorAll('.pad');

pads.forEach(pad => {

    pad.addEventListener('click', () => {

        const audioPath = pad.dataset.sound;

        const audio = new Audio(audioPath);

        audio.currentTime = 0;
        audio.play();

    });

});