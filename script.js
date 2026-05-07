// ENTRADA
function entrar() {
    document.getElementById('inicio').style.display = 'none';
    document.getElementById('contenido').style.display = 'block';
    mostrarToast('🛸 Modo reparación activado · Rula-Jumbo cargada 🎰');
    crearLluvia('🍫', 10);
    crearLluvia('💙', 10);
}

// TOAST
function mostrarToast(mensaje) {
    const toast = document.createElement('div');
    toast.className = 'toast-pop';
    toast.innerText = mensaje;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2800);
}

// LLUVIA DE EMOJIS
function crearLluvia(emoji, cantidad = 15) {
    for(let i=0; i<cantidad; i++) {
        const elem = document.createElement('div');
        elem.className = 'floating-item';
        elem.innerHTML = emoji;
        elem.style.left = Math.random() * 100 + 'vw';
        elem.style.fontSize = Math.random() * 30 + 20 + 'px';
        elem.style.animation = `floatUp ${Math.random() * 2 + 3}s linear forwards`;
        document.body.appendChild(elem);
        setTimeout(() => elem.remove(), 5000);
    }
}

// ================= 🎰 RULA-JUMBO =================
const opcionesRula = [
    { emoji: "🍫✨", texto: "¡JUMBO DORADA! Te debo un chocolate real." },
    { emoji: "💙🎤", texto: "Blessd dice: 'Tenés que perdonarlo' (Es ley)." },
    { emoji: "🏐😂", texto: "CASTIGO: Explicarme voley mientras como una Jumbo." },
    { emoji: "🎰💙", texto: "¡JACKPOT! Se cancela el enojo por hoy." }
];

document.getElementById('girarRulaBtn').addEventListener('click', function() {
    let reel = document.getElementById('jumboReel');
    let res = document.getElementById('resultadoRula');
    let count = 0;
    
    let interval = setInterval(() => {
        let randomOp = opcionesRula[Math.floor(Math.random() * opcionesRula.length)];
        reel.innerHTML = randomOp.emoji;
        count++;
        if(count > 10) {
            clearInterval(interval);
            let final = opcionesRula[Math.floor(Math.random() * opcionesRula.length)];
            reel.innerHTML = final.emoji;
            res.innerHTML = `🎰 RESULTADO: ${final.texto}`;
            crearLluvia('🍫', 10);
        }
    }, 100);
});

// ================= 🕵️ DETECTOR BLESSD =================
document.getElementById('detectarBtn').addEventListener('click', function() {
    let screen = document.getElementById('scannerScreen');
    screen.innerHTML = "🔎 Escaneando niveles de enojo...";
    
    setTimeout(() => {
        let esBroma = Math.random() > 0.5;
        if(esBroma) {
            screen.innerHTML = "✅ DETECCIÓN: 0% Enojo real. <br>🎤 Blessd: 'Esa sonrisa la delata'.";
            crearLluvia('💙', 10);
        } else {
            screen.innerHTML = "⚠️ ADVERTENCIA: 0.1% Enojo.<br>📀 Solución: Aplicar dosis de Jumbos.";
        }
    }, 1500);
});

// ========== BOTÓN QUE HUYE ==========
const btnHuye = document.getElementById('btn-huye');
const bromaArea = document.getElementById('bromaArea');
let intentosHuir = 0;

btnHuye.addEventListener('mouseenter', () => {
    let x = Math.random() * (window.innerWidth - 100);
    let y = Math.random() * (window.innerHeight - 50);
    btnHuye.style.position = 'fixed';
    btnHuye.style.left = x + 'px';
    btnHuye.style.top = y + 'px';
    
    intentosHuir++;
    if (intentosHuir > 5) bromaArea.innerHTML = "😂 ¡Ya ríete, es imposible atraparme!";
});

// BOTONES FINALES
document.getElementById('btnSi').addEventListener('click', () => {
    document.getElementById('respuesta-final').innerHTML = "le debo una jumbo(me acuerda)";
    crearLluvia('🎉', 30);
});

document.getElementById('btnNo').addEventListener('click', () => {
    document.getElementById('respuesta-final').innerHTML = " Entendido... seguiré aquí hasta que la Rula-Jumbo te convenza.";
});