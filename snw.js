let a = document.getElementById('inp1');
let b = document.getElementById('inp2');
let c = document.getElementById('btn');
c.addEventListener('click', () => {
    let combined = (a.value + b.value).toLowerCase();
    let sum = 0;
    for (let i = 0; i < combined.length; i++) {
        sum += combined.charCodeAt(i) * (i + 1);
    }
    let percent = (sum * 7) % 101;
    let d = document.getElementById('love');
    d.innerText = percent + '%';
    if (percent > 80) {
        document.querySelector('audio').muted = false;
        document.querySelector('audio').loop = true;
        document.querySelector('audio').play();
    } else {
      //   document.querySelector('audio').pause();
        document.querySelector('audio').muted = true;
        document.querySelector('audio').loop = false;
    }
});
