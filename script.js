// Olhos seguindo o cursor
document.addEventListener('mousemove', (e) => {
    const pupils = document.querySelectorAll('.pupil');
    
    pupils.forEach((pupil) => {
        const eye = pupil.parentElement;
        const eyeRect = eye.getBoundingClientRect();
        const eyeCenterX = eyeRect.left + eyeRect.width / 2;
        const eyeCenterY = eyeRect.top + eyeRect.height / 2;
        
        const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);
        const distance = Math.min(15, Math.hypot(e.clientX - eyeCenterX, e.clientY - eyeCenterY) / 10);
        
        const pupilX = Math.cos(angle) * distance;
        const pupilY = Math.sin(angle) * distance;
        
        pupil.style.transform = `translate(calc(-50% + ${pupilX}px), calc(-50% + ${pupilY}px))`;
        pupil.style.animation = 'none';
    });
});

// Efeito de shake no corpo
function shakeBody() {
    document.body.style.animation = 'shake 0.5s';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 500);
}

// Adicionar keyframe para shake
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10% { transform: translateX(-10px) rotate(-0.5deg); }
        20% { transform: translateX(10px) rotate(0.5deg); }
        30% { transform: translateX(-10px) rotate(-0.5deg); }
        40% { transform: translateX(10px) rotate(0.5deg); }
        50% { transform: translateX(-10px) rotate(-0.5deg); }
        60% { transform: translateX(10px) rotate(0.5deg); }
        70% { transform: translateX(-10px) rotate(-0.5deg); }
        80% { transform: translateX(10px) rotate(0.5deg); }
        90% { transform: translateX(-10px) rotate(-0.5deg); }
    }
`;
document.head.appendChild(style);

// Flash vermelho assustador
function redFlash() {
    const originalBg = document.body.style.background;
    document.body.style.background = '#ff0000';
    document.body.style.transition = 'background 0.1s';
    
    setTimeout(() => {
        document.body.style.background = originalBg;
    }, 100);
    
    setTimeout(() => {
        document.body.style.transition = '';
    }, 200);
}

// Som de susto (sem áudio real, apenas efeito visual)
function scareEffect() {
    // Shake
    shakeBody();
    
    // Flash vermelho
    setTimeout(() => redFlash(), 100);
    setTimeout(() => redFlash(), 300);
    
    // Criar criaturas temporárias assustadoras
    createJumpScareCreatures();
    
    // Fazer portal pulsar violentamente
    const portal = document.querySelector('.portal');
    portal.style.animation = 'portal-scare 1s ease-out';
    setTimeout(() => {
        portal.style.animation = '';
    }, 1000);
}

// Criar criaturas de susto que aparecem rapidamente
function createJumpScareCreatures() {
    const creatures = ['💀', '👹', '🧟', '👻', '😈', '👺', '🎃'];
    const positions = [
        { top: '20%', left: '20%' },
        { top: '20%', right: '20%' },
        { bottom: '20%', left: '20%' },
        { bottom: '20%', right: '20%' },
        { top: '50%', left: '50%' }
    ];
    
    positions.forEach((pos, index) => {
        setTimeout(() => {
            const creature = document.createElement('div');
            creature.textContent = creatures[Math.floor(Math.random() * creatures.length)];
            creature.style.cssText = `
                position: fixed;
                font-size: 6rem;
                z-index: 9999;
                animation: jumpscare 0.8s ease-out;
                filter: drop-shadow(0 0 20px #ff0000);
                ${Object.entries(pos).map(([key, val]) => `${key}: ${val}`).join(';')};
                transform: translate(-50%, -50%);
                pointer-events: none;
            `;
            document.body.appendChild(creature);
            
            setTimeout(() => creature.remove(), 800);
        }, index * 100);
    });
}

// Adicionar animação de jumpscare
const jumpscareStyle = document.createElement('style');
jumpscareStyle.textContent = `
    @keyframes jumpscare {
        0% {
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 0;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.5) rotate(180deg);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(0) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes portal-scare {
        0%, 100% {
            transform: scale(1);
        }
        25% {
            transform: scale(1.3) rotate(10deg);
        }
        50% {
            transform: scale(0.8) rotate(-10deg);
        }
        75% {
            transform: scale(1.2) rotate(5deg);
        }
    }
`;
document.head.appendChild(jumpscareStyle);

// Evento do botão do portal
const scaryButton = document.querySelector('.scary-button');
scaryButton.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Efeito de susto
    scareEffect();
    
    // Mensagem assustadora após os efeitos
    setTimeout(() => {
        alert('👻 BOO! Você foi escolhido pelo portal...\n💀 Prepare-se para o TERROR!\n🕷️ Não há escapatória...');
    }, 1200);
});

// Efeito hover nos cards com som visual
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.zIndex = '100';
        
        // Mini shake no card
        this.style.animation = 'card-shake 0.3s';
        setTimeout(() => {
            this.style.animation = '';
        }, 300);
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// Adicionar animação de shake no card
const cardShakeStyle = document.createElement('style');
cardShakeStyle.textContent = `
    @keyframes card-shake {
        0%, 100% { transform: translateY(-10px) scale(1.02); }
        25% { transform: translateY(-12px) scale(1.02) rotate(1deg); }
        75% { transform: translateY(-12px) scale(1.02) rotate(-1deg); }
    }
`;
document.head.appendChild(cardShakeStyle);

// Portal pulsando ao passar o mouse
const portal = document.querySelector('.portal');
portal.addEventListener('mouseenter', () => {
    portal.style.transform = 'scale(1.1)';
    portal.style.transition = 'transform 0.3s';
});

portal.addEventListener('mouseleave', () => {
    portal.style.transform = 'scale(1)';
});

// Efeito assustador aleatório a cada 30 segundos
setInterval(() => {
    // Flash sutil
    setTimeout(() => redFlash(), Math.random() * 1000);
    
    // Mini shake
    if (Math.random() > 0.5) {
        shakeBody();
    }
    
    // Criar uma criatura temporária
    const creatures = ['👁️', '🦇', '🕸️', '⚡'];
    const creature = document.createElement('div');
    creature.textContent = creatures[Math.floor(Math.random() * creatures.length)];
    creature.style.cssText = `
        position: fixed;
        top: ${Math.random() * 80 + 10}%;
        left: ${Math.random() * 80 + 10}%;
        font-size: 3rem;
        z-index: 1000;
        animation: fade-creature 3s ease-out;
        filter: drop-shadow(0 0 15px #8b00ff);
        pointer-events: none;
    `;
    document.body.appendChild(creature);
    
    setTimeout(() => creature.remove(), 3000);
}, 30000);

// Animação para criaturas aleatórias
const fadeCreatureStyle = document.createElement('style');
fadeCreatureStyle.textContent = `
    @keyframes fade-creature {
        0% {
            opacity: 0;
            transform: scale(0) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: scale(1.2) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: scale(0) rotate(360deg);
        }
    }
`;
document.head.appendChild(fadeCreatureStyle);

// Cursor customizado assustador
document.addEventListener('mousemove', (e) => {
    // Criar rastro fantasmagórico
    if (Math.random() > 0.95) {
        const trail = document.createElement('div');
        trail.textContent = '✨';
        trail.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            font-size: 1rem;
            pointer-events: none;
            z-index: 9998;
            animation: trail-fade 1s ease-out;
            color: #8b00ff;
        `;
        document.body.appendChild(trail);
        
        setTimeout(() => trail.remove(), 1000);
    }
});

// Animação do rastro
const trailStyle = document.createElement('style');
trailStyle.textContent = `
    @keyframes trail-fade {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0) translateY(-50px);
        }
    }
`;
document.head.appendChild(trailStyle);

console.log('👻 Portal do Terror carregado... Você está sendo observado... 👁️');