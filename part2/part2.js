const btnNao = document.getElementById('nao')
const btnSim = document.getElementById('sim')
const msgFeliz = document.getElementById('feliz')

function fugir() {
    const largura = window.innerWidth;
    const altura = window.innerHeight;

    const x = Math.random() * (largura - 200);
    const y = Math.random() * (altura - 150);

    btnNao.style.position = 'absolute';
    btnNao.style.left = `${x}px`;
    btnNao.style.top = `${y}px`;
    btnNao.style.right = 'auto';
}

btnSim.addEventListener('click', () => {
    document.querySelector('h1').style.display =  'none';
    document.querySelector('.buttons').style.display = 'none';
    msgFeliz.style.display = 'block';

})

btnNao.addEventListener('mouseover', fugir);
// btnNao.addEventListener('click', fugir);

btnNao.addEventListener('touchstart', (e) => {
    e.preventDefault()
    fugir()
})
