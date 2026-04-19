document.addEventListener("DOMContentLoaded", () => {
    const universo = document.getElementById('universo');
    const escenario = document.getElementById('escenario');
    const contenedorPlanetas = document.getElementById('planetas');
    const contenedorTextos = document.getElementById('textos');
    const musica = document.getElementById('miMusica');
    const btnMusica = document.getElementById('btnMusica');

    // 🌌 ESTRELLAS
    const estrellas = document.createElement('div');
    estrellas.style.position = 'fixed';
    estrellas.style.pointerEvents = 'none';
    estrellas.style.width = '1px';
    estrellas.style.height = '1px';
    estrellas.style.top = '0';
    estrellas.style.left = '0'

    let shadows = [];
for(let i = 0; i < 500; i++) {
    shadows.push(`${Math.random() * window.innerWidth}px ${Math.random() * window.innerHeight}px rgba(255,255,255,${Math.random()})`);
}
    estrellas.style.boxShadow = shadows.join(',');
    document.body.appendChild(estrellas);

    // 🪐 PLANETAS
const planetasData = [
    { color: '#a5a5a5', tamaño: 14, radio: 60, vel: 0.015, angulo: 0 },
    { color: '#e3bb76', tamaño: 20, radio: 95, vel: 0.012, angulo: 45 },
    { color: '#2271b3', tamaño: 22, radio: 130, vel: 0.009, angulo: 120 },
    { color: '#e27b58', tamaño: 18, radio: 165, vel: 0.007, angulo: 200 },
    { color: '#d39c7e', tamaño: 45, radio: 210, vel: 0.005, angulo: 270 },
    { color: '#c5ab6e', tamaño: 38, radio: 260, vel: 0.004, angulo: 320 }
];
    const frases = [
        "Tu sonrisa 😃", "Mi suerte 🍀", "Mi alegría 😊", "Mi favorita ❤️", 
        "Mi debilidad 🤒", "Eres mi cielo 🌌", "Mi luz 💡", "Mi refugio 🏠",
        "Mi energia ⚡", "Solo tú 🌹", "Mi verdad 💎", "Mi inspiración 🎨",
        "Mi sol ☀️", "Mi universo 🪐", "Eres brillante 🌠", "Tus ojitos 👁",
        "Mi calma 🌊", "Mi mundo 🌎", "Mi sueño ✨", "Chinita bella 🫶🏽"
    ];

    const elementos = [];

    // 🪐 CREAR PLANETAS
    planetasData.forEach((p) => {
        const orbita = document.createElement('div');
        orbita.className = 'orbita-planeta';
        orbita.style.width = `${p.radio * 2}px`;
        orbita.style.height = `${p.radio * 2}px`;
        contenedorPlanetas.appendChild(orbita);

        const planeta = document.createElement('div');
        planeta.className = 'cuerpo-planeta sprite-3d';
        planeta.style.width = `${p.tamaño}px`;
        planeta.style.height = `${p.tamaño}px`;
        contenedorPlanetas.appendChild(planeta);

        elementos.push({
            el: planeta,
            radio: p.radio,
            vel: p.vel,
            angulo: p.angulo,
            tipo: 'planeta',
            color: p.color
        });
    });

    // 💬 TEXTO EN ANILLO
    const radioTexto = 320;

    const orbitaTexto = document.createElement('div');
    orbitaTexto.className = 'orbita-texto';
    orbitaTexto.style.width = `${radioTexto * 2}px`;
    orbitaTexto.style.height = `${radioTexto * 2}px`;
    contenedorTextos.appendChild(orbitaTexto);

    frases.forEach((frase, i) => {
        const texto = document.createElement('div');
        texto.className = 'etiqueta-texto sprite-3d';
        texto.innerText = frase;
        contenedorTextos.appendChild(texto);

        const anguloSeparacion = (Math.PI * 2) / frases.length;

        elementos.push({
            el: texto,
            radio: radioTexto,
            vel: 0.002,
            angulo: i * anguloSeparacion,
            tipo: 'texto'
        });
    });

    // 🖱️ CONTROL DE ROTACIÓN
    let isDragging = false;
    let rotationX = 75;
    let rotationZ = 0;

    escenario.addEventListener('mousedown', () => isDragging = true);
    window.addEventListener('mouseup', () => isDragging = false);

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        rotationZ += e.movementX * 0.4;
        rotationX -= e.movementY * 0.4;
        rotationX = Math.max(25, Math.min(85, rotationX));
    });

    // 🎬 ANIMACIÓN
    const animar = () => {
        universo.style.transform = `rotateX(${rotationX}deg) rotateZ(${rotationZ}deg)`;

        elementos.forEach((item) => {
            item.angulo += item.vel;

            const x = Math.cos(item.angulo) * item.radio;
            const y = Math.sin(item.angulo) * item.radio;

            // 🎯 PROFUNDIDAD FAKE (ESCALA)
            let escala = 1;
            if (item.tipo === 'planeta') {
                escala = 1 + Math.sin(item.angulo) * 0.2;
            }

            // 🌑 Z-INDEX DINÁMICO
            if (y < -20) {
                item.el.style.zIndex = "40";
                item.el.style.opacity = "0.85";
            } else {
                item.el.style.zIndex = "60";
                item.el.style.opacity = "1";
            }

            // 🌗 ILUMINACIÓN MEJORADA
            if (item.tipo === 'planeta') {
                const luz = (Math.cos(item.angulo) + 1) / 2;

                item.el.style.background = `
                radial-gradient(circle at 30% 30%, 
                ${item.color}, 
                rgba(0,0,0, ${1 - luz})
                )
                `;
            }

            // 🎯 TRANSFORM FINAL (EL BUENO)
            item.el.style.transform = `
            translate(-50%, -50%) 
            translate(${x}px, ${y}px)
            scale(${escala})
            rotateZ(${-rotationZ}deg) 
            rotateX(${-rotationX}deg)
            `;
        });

        const sol = document.querySelector('.sol');
        const titulo = document.querySelector('.titulo-3d');

        sol.style.transform = `
        translate(-50%, -50%) 
        rotateZ(${-rotationZ}deg) 
        rotateX(${-rotationX}deg)
        `;

        titulo.style.transform = `
        translate(-50%, -50%) 
        translateY(-250px)
        rotateZ(${-rotationZ}deg) 
        rotateX(${-rotationX}deg)
        `;

        requestAnimationFrame(animar);
    };
    // Control del botón de música
    btnMusica.addEventListener('click', () => {
        if (musica.paused) {
            musica.play();
            btnMusica.innerText = "PAUSE";
        } else {
            musica.pause();
            btnMusica.innerText = "PLAY";
        }
    });

    // Reproducción automática al primer clic en el universo
    escenario.addEventListener('mousedown', () => {
        if (musica.paused) {
            musica.play();
            btnMusica.innerText = "PAUSE";
        }
    }, { once: true });
    animar();
});