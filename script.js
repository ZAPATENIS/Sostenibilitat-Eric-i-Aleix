/**
 * ODS 12 NEXUS - Engine v5.0
 * Eric Rodó & Aleix Durán
 */

// 1. GESTIÓ DE CÀRREGA
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 600);
    }, 1200);
});

// 2. CÀLCUL I NÚMEROS DINÀMICS
function updateScore() {
    const s1 = parseInt(document.getElementById('s1').value);
    const s2 = parseInt(document.getElementById('s2').value);
    const s3 = parseInt(document.getElementById('s3').value);

    document.getElementById('n1').innerText = s1 + '%';
    document.getElementById('n2').innerText = s2 + '%';
    document.getElementById('n3').innerText = s3 + '%';

    const mitjana = Math.round((s1 + s2 + s3) / 3);
    const display = document.getElementById('final-val');
    display.innerText = mitjana;

    // Actualitzem cercle de progrés (SVG)
    const circle = document.getElementById('ring');
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    const offset = circumference - (mitjana / 100) * circumference;
    circle.style.strokeDashoffset = offset;

    // LÒGICA DE MISSATGES I CONSELLS
    const msg = document.getElementById('feedback-msg');
    const badge = document.getElementById('status-badge');
    const tipsContainer = document.getElementById('tips-container');
    const tipsList = document.getElementById('tips-list');

    tipsList.innerHTML = ""; // Netegem llista

    if (mitjana === 0) {
        msg.innerText = "Ajusta els valors per començar";
        badge.innerText = "ESPERANT DADES";
        tipsContainer.style.display = "none";
    } 
    else if (mitjana < 50) {
        // MENYS DE 50 PUNTS
        msg.innerText = "Has d'esforçar-te més! El planeta et necessita. ⚠️";
        msg.style.color = "#ff4d4d";
        circle.style.stroke = "#ff4d4d";
        badge.innerText = "RECEPTA DE MILLORA";
        badge.style.background = "#ff4d4d";
        tipsContainer.style.display = "block";

        const consells = [
            "Redueix el temps de les teves dutxes per estalviar aigua.",
            "Separa millor els teus residus electrònics i portals al punt blau.",
            "Compra només el que realment necessites per evitar malbaratar."
        ];
        consells.forEach(c => tipsList.innerHTML += `<li><i class="fas fa-exclamation-triangle"></i> ${c}</li>`);
    } 
    else {
        // 50 O MÉS PUNTS
        msg.innerText = "Molt bé, segueix així! Estàs fent un bon consum. 🏆";
        msg.style.color = "#10b981";
        circle.style.stroke = "#10b981";
        badge.innerText = "ESTAT OPTIM";
        badge.style.background = "#10b981";
        tipsContainer.style.display = "block";

        const consells = [
            "Explica el que fas als teus companys de l'Estatut!",
            "Segueix prioritzant els productes de proximitat i temporada.",
            "Prova d'incorporar el compostatge si tens espai a casa."
        ];
        consells.forEach(c => tipsList.innerHTML += `<li><i class="fas fa-check-circle"></i> ${c}</li>`);
    }
}

// 3. MODALS I ALTRES FUNCIONS
const dadesRiscos = {
    legal: { t: "Seguretat i Risc Legal", x: "Incomplir les normatives pot comportar multes de fins a 50.000€ segons la Llei 2026." },
    eco: { t: "Emergència Ambiental", x: "A Rubí, el consum excessiu ja afecta directament els nostres recursos locals." },
    salut: { t: "Benestar i Salut Pública", x: "La producció no responsable genera toxines que afecten la salut a llarg termini." }
};

function openModal(tipus) {
    document.getElementById('modal-title').innerText = dadesRiscos[tipus].t;
    document.getElementById('modal-text').innerText = dadesRiscos[tipus].x;
    const m = document.getElementById('modal');
    m.style.display = 'flex';
    setTimeout(() => m.children[0].style.transform = 'scale(1)', 50);
}

function closeModal() {
    const m = document.getElementById('modal');
    m.children[0].style.transform = 'scale(0.8)';
    setTimeout(() => m.style.display = 'none', 300);
}

function scrollToId(id) { document.getElementById(id).scrollIntoView({ behavior: 'smooth' }); }
function showContact() { alert("Eric Rodó & Aleix Durán - SMX1 Project."); }

updateScore();