document.addEventListener('DOMContentLoaded', () => {
    const poemLines = document.querySelectorAll('.poem-line');
    
    poemLines.forEach((line, index) => {
        const delay = line.getAttribute('data-delay');
        line.style.animationDelay = `${delay * 0.3}s`;
    });
    
    // 添加粒子效果
    createParticles();
    
    // 滑鼠移動效果
    document.addEventListener('mousemove', (e) => {
        const particles = document.querySelectorAll('.particle');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        particles.forEach((particle, i) => {
            const speed = (i + 1) * 0.5;
            particle.style.transform = `translate(${x * speed * 20}px, ${y * speed * 20}px)`;
        });
    });
});

function createParticles() {
    const container = document.querySelector('.background-animation');
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 5 + 2}px;
            height: ${Math.random() * 5 + 2}px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 5}s infinite;
            transition: transform 0.3s ease;
        `;
        container.appendChild(particle);
    }
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
        }
    `;
    document.head.appendChild(style);
}

// 遊戲狀態
const gameState = {
    courage: 50,
    love: 30,
    masterBlessing: 0,
    currentScene: 0,
    choices: [],
    poemLines: []
};

// 遊戲劇本
const gameScript = [
    {
        scene: 'intro',
        speaker: '旁白',
        text: '你是周奕宏，聽說越南有位命中注定的佳人等待著你。但這趟旅程充滿未知...',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        character: '🧑',
        next: 1
    },
    {
        scene: 'decision1',
        speaker: '周奕宏的內心',
        text: '要不要出發去越南呢？這是個重大的決定...',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        character: '🤔',
        choices: [
            { text: '💪 立刻出發！愛情不等人！', courage: 20, next: 2, poem: '周君奕宏志未央，' },
            { text: '🤔 先找人諮詢一下建議...', courage: -10, next: 3, poem: '周君奕宏心徬徨，' }
        ]
    },
    {
        scene: 'direct',
        speaker: '旁白',
        text: '你決定憑著一股熱血直接前往越南！勇氣可嘉，但缺乏準備...',
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        character: '✈️',
        next: 5
    },
    {
        scene: 'master',
        speaker: '旁白',
        text: '你決定先尋求建議。突然想起了傳說中的范翔宇大師！',
        background: 'linear-gradient(135deg, #ffd89b 0%, #19547b 100%)',
        character: '🏮',
        next: 4
    },
    {
        scene: 'master_meet',
        speaker: '范翔宇大師',
        text: '年輕人，我看你印堂發亮，是為愛而來吧？',
        background: 'linear-gradient(135deg, #FFD700 0%, #FF8C00 100%)',
        character: '🧙',
        choices: [
            { text: '🙏 懇請大師指點迷津！', masterBlessing: 50, next: 6, poem: '范師翔宇指迷津，' },
            { text: '😅 大師說笑了，我只是路過...', courage: -20, next: 5, poem: '錯失良機悔當初，' }
        ]
    },
    {
        scene: 'no_master',
        speaker: '旁白',
        text: '沒有大師的指點，你孤身前往越南，旅途顯得格外艱難...',
        background: 'linear-gradient(135deg, #434343 0%, #000000 100%)',
        character: '😰',
        next: 7
    },
    {
        scene: 'master_teach',
        speaker: '范翔宇大師',
        text: '愛情需要真心、耐心與智慧。記住：真誠待人，命運自會眷顧你！',
        background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
        character: '✨',
        next: 8,
        poem: '大道真言照心房。'
    },
    {
        scene: 'vietnam_struggle',
        speaker: '旁白',
        text: '你在越南遇到了語言障礙和文化差異，感到十分挫折...',
        background: 'linear-gradient(135deg, #606c88 0%, #3f4c6b 100%)',
        character: '😓',
        choices: [
            { text: '💪 堅持下去！不放棄！', courage: 15, next: 9 },
            { text: '😢 也許該回家了...', next: 10, ending: 'bad' }
        ]
    },
    {
        scene: 'vietnam_blessed',
        speaker: '旁白',
        text: '在大師的教導下，你來到越南。你用真誠的心對待每個人...',
        background: 'linear-gradient(135deg, #56CCF2 0%, #2F80ED 100%)',
        character: '😊',
        next: 9,
        poem: '南國芳華待君至，'
    },
    {
        scene: 'meet_girl',
        speaker: '旁白',
        text: '在一個美麗的午後，你遇到了一位溫柔善良的越南姑娘...',
        background: 'linear-gradient(135deg, #FFDEE9 0%, #B5FFFC 100%)',
        character: '👩',
        choices: [
            { text: '❤️ 鼓起勇氣上前搭話', love: 30, next: 11, poem: '佳人如玉映春光。' },
            { text: '😳 太緊張了，先觀察觀察...', love: -10, next: 12 }
        ]
    },
    {
        scene: 'give_up',
        speaker: '旁白',
        text: '你選擇了放棄，回到了家鄉。也許愛情不是你此時的緣分...',
        background: 'linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)',
        character: '😔',
        ending: 'bad'
    },
    {
        scene: 'success',
        speaker: '越南姑娘',
        text: '你的真誠打動了她。她願意與你相識相知...',
        background: 'linear-gradient(135deg, #FA709A 0%, #FEE140 100%)',
        character: '💕',
        next: 13,
        poem: '師恩永記心中銘，'
    },
    {
        scene: 'hesitate',
        speaker: '旁白',
        text: '你猶豫不決，錯過了最佳時機。她已經離開了...',
        background: 'linear-gradient(135deg, #868F96 0%, #596164 100%)',
        character: '😞',
        next: 10,
        ending: 'bad'
    },
    {
        scene: 'happy_ending',
        speaker: '旁白',
        text: '在范翔宇大師的祝福下，你們手牽手，準備回到家鄉開始新生活...',
        background: 'linear-gradient(135deg, #FFD700 0%, #FF69B4 100%)',
        character: '💑',
        ending: 'good',
        poem: '攜手歸來共翱翔。'
    }
];

// 初始化遊戲
function initGame() {
    new ParticleSystem();
    animateCursor();
    
    document.getElementById('startGame').addEventListener('click', startGame);
    document.getElementById('restartBtn').addEventListener('click', () => location.reload());
    document.getElementById('modeToggle').addEventListener('click', toggleMode);
}

// 開始遊戲
function startGame() {
    document.getElementById('gameIntro').style.display = 'none';
    document.getElementById('gameMain').style.display = 'block';
    document.getElementById('statusBar').style.display = 'block';
    
    showScene(0);
}

// 顯示場景
function showScene(sceneIndex) {
    const scene = gameScript[sceneIndex];
    if (!scene) return;
    
    // 更新背景
    document.querySelector('.scene-image').style.background = scene.background;
    
    // 更新角色
    document.querySelector('.portrait-emoji').textContent = scene.character;
    
    // 顯示對話
    typeDialogue(scene.speaker, scene.text, () => {
        if (scene.ending) {
            showEnding(scene.ending);
        } else if (scene.choices) {
            showChoices(scene.choices);
        } else {
            showNextButton(scene.next);
        }
        
        // 添加詩句
        if (scene.poem) {
            gameState.poemLines.push(scene.poem);
        }
    });
}

// 打字機效果顯示對話
function typeDialogue(speaker, text, callback) {
    const speakerEl = document.getElementById('speakerName');
    const textEl = document.getElementById('dialogueText');
    const nextBtn = document.getElementById('nextBtn');
    const choicesEl = document.getElementById('choicesContainer');
    
    speakerEl.textContent = speaker;
    textEl.textContent = '';
    nextBtn.style.display = 'none';
    choicesEl.style.display = 'none';
    
    let i = 0;
    const typingInterval = setInterval(() => {
        if (i < text.length) {
            textEl.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typingInterval);
            if (callback) callback();
        }
    }, 50);
}

// 顯示選擇按鈕
function showChoices(choices) {
    const container = document.getElementById('choicesContainer');
    container.innerHTML = '';
    container.style.display = 'flex';
    
    choices.forEach((choice, index) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = choice.text;
        btn.style.animationDelay = `${index * 0.1}s`;
        
        btn.addEventListener('click', () => {
            makeChoice(choice);
        });
        
        container.appendChild(btn);
    });
}

// 做出選擇
function makeChoice(choice) {
    // 更新狀態
    if (choice.courage) {
        gameState.courage = Math.max(0, Math.min(100, gameState.courage + choice.courage));
        updateStatusBar('courageBar', gameState.courage);
    }
    if (choice.love) {
        gameState.love = Math.max(0, Math.min(100, gameState.love + choice.love));
        updateStatusBar('loveBar', gameState.love);
    }
    if (choice.masterBlessing) {
        gameState.masterBlessing = Math.max(0, Math.min(100, gameState.masterBlessing + choice.masterBlessing));
        updateStatusBar('masterBar', gameState.masterBlessing);
    }
    
    // 添加詩句
    if (choice.poem) {
        gameState.poemLines.push(choice.poem);
    }
    
    // 檢查是否直接結局
    if (choice.ending) {
        showEnding(choice.ending);
    } else {
        showScene(choice.next);
    }
}

// 顯示下一步按鈕
function showNextButton(nextScene) {
    const btn = document.getElementById('nextBtn');
    btn.style.display = 'block';
    btn.onclick = () => showScene(nextScene);
}

// 更新狀態條
function updateStatusBar(barId, value) {
    document.getElementById(barId).style.width = value + '%';
}

// 顯示結局
function showEnding(endingType) {
    document.getElementById('gameMain').style.display = 'none';
    document.getElementById('gameEnding').style.display = 'block';
    
    const titleEl = document.getElementById('endingTitle');
    const poemEl = document.getElementById('endingPoem');
    const textEl = document.getElementById('endingText');
    
    if (endingType === 'good' && gameState.masterBlessing >= 50) {
        titleEl.textContent = '🎉 完美結局 🎉';
        poemEl.innerHTML = gameState.poemLines.map(line => 
            `<div class="poem-line">${line}</div>`
        ).join('');
        textEl.textContent = '在范翔宇大師的指引下，周奕宏成功找到了心愛的越南新娘。他們的愛情故事將被傳頌，成為一段佳話！';
    } else if (endingType === 'good') {
        titleEl.textContent = '😊 普通結局';
        poemEl.innerHTML = gameState.poemLines.map(line => 
            `<div class="poem-line">${line}</div>`
        ).join('');
        textEl.textContent = '雖然過程艱辛，但周奕宏最終找到了愛情。也許沒有大師的祝福，但真心終會得到回報。';
    } else {
        titleEl.textContent = '😔 遺憾結局';
        poemEl.innerHTML = `
            <div class="poem-line">周君奕宏心徬徨，</div>
            <div class="poem-line">愛情之路多坎坷。</div>
            <div class="poem-line">錯失良機悔當初，</div>
            <div class="poem-line">來日方長莫蹉跎。</div>
        `;
        textEl.textContent = '這次的旅程以遺憾告終。但人生還很長，也許下一次會有不同的結果...';
    }
}

// 粒子系統和其他功能
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particles-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.init();
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.createParticles();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        for (let i = 0; i < 50; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            
            if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;
            
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 215, 0, ${p.opacity})`;
            this.ctx.fill();
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// 自定義游標
const cursorTrail = document.querySelector('.cursor-trail');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.1;
    cursorY += (mouseY - cursorY) * 0.1;
    
    if (cursorTrail) {
        cursorTrail.style.left = cursorX + 'px';
        cursorTrail.style.top = cursorY + 'px';
    }
    
    requestAnimationFrame(animateCursor);
}

// 切換日夜模式
let isLightMode = false;
function toggleMode() {
    isLightMode = !isLightMode;
    document.body.classList.toggle('light-mode');
    document.querySelector('.mode-toggle .icon').textContent = isLightMode ? '☀️' : '🌙';
}

// 初始化
document.addEventListener('DOMContentLoaded', initGame);
