let currentAudio = null;

const pads = document.querySelectorAll('.pad');
const tabs = document.querySelectorAll('.tab');
const pages = document.querySelectorAll('.page');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        pages.forEach(p => p.classList.remove('active'));

        tab.classList.add('active');
        document.getElementById(tab.dataset.target)
            .classList.add('active');

        document.body.className =
            tab.dataset.target === 'arraia'
                ? 'theme-arraia'
                : 'theme-futebol';
    });
});

document.body.classList.add('theme-futebol');

pads.forEach(pad => {

    pad.addEventListener('click', () => {

        const audioPath = pad.dataset.sound;

        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }
        
        currentAudio = new Audio(audioPath);
        currentAudio.play();

    });

});

document.getElementById('stopBtn').addEventListener('click', () => {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
    }
});