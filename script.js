// 1. Get all elements from HTML
const sStart = document.getElementById('screen-start');
const sCount = document.getElementById('screen-countdown');
const sCeleb = document.getElementById('screen-celebration');
const startBtn = document.getElementById('start-btn');
const countNum = document.getElementById('countdown-number');
const bgMusic = document.getElementById('bgMusic');
const cake = document.getElementById('cake-box');
const bday = document.getElementById('bday-text');
const wish = document.getElementById('wish-text');
const canvas = document.getElementById('effects');
const ctx = canvas.getContext('2d');

// 2. Setup Canvas
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let active = false, particles = [], petals = [];
const colors = ['#bc13fe', '#ff0080', '#e0b0ff', '#ffffff', '#00bfff'];

// 3. Click Function
startBtn.onclick = () => {
    // START AT 30 SECONDS
    bgMusic.currentTime = 33; 
    bgMusic.play();
    
    sStart.classList.add('hidden');
    setTimeout(() => { 
        sStart.style.display = 'none'; 
        sCount.classList.remove('hidden'); 
        startTimer(); 
    }, 500);
};

function startTimer() {
    let c = 10;
    const t = setInterval(() => {
        c--;
        if(c > 0) countNum.innerText = c;
        else if(c === 0) { 
            countNum.innerText = "Ready!"; 
            countNum.style.fontSize = "4rem"; 
        }
        else { 
            clearInterval(t); 
            showCeleb(); 
        }
    }, 1000);
}

function showCeleb() {
    sCount.classList.add('hidden');
    setTimeout(() => {
        sCount.style.display = 'none'; 
        sCeleb.classList.remove('hidden');
        cake.classList.add('cake-drop'); 
        bday.classList.add('show-text'); 
        wish.classList.add('show-wish');
        active = true; 
        initPetals(); 
        loop();
    }, 500);
}

// --- Effects Logic ---
class Part {
    constructor(x,y,c) {
        this.x=x; this.y=y; this.c=c; this.a=1; 
        this.v={x:(Math.random()-0.5)*10, y:(Math.random()-0.5)*10};
    }
    draw() { ctx.globalAlpha=this.a; ctx.fillStyle=this.c; ctx.beginPath(); ctx.arc(this.x,this.y,2,0,Math.PI*2); ctx.fill(); }
    update() { this.x+=this.v.x; this.y+=this.v.y; this.v.y+=0.05; this.a-=0.01; this.draw(); }
}

class Petal {
    constructor() { this.x=Math.random()*canvas.width; this.y=Math.random()*-canvas.height; this.s=Math.random()*2+1; this.rot=Math.random()*360; }
    draw() { ctx.save(); ctx.translate(this.x,this.y); ctx.rotate(this.rot*Math.PI/180); ctx.fillStyle='#e0b0ff'; ctx.globalAlpha=0.4; ctx.beginPath(); ctx.ellipse(0,0,5,8,0,0,Math.PI*2); ctx.fill(); ctx.restore(); }
    update() { this.y+=this.s; this.rot+=1; if(this.y>canvas.height) this.y=-10; this.draw(); }
}

function initPetals() { for(let i=0; i<40; i++) petals.push(new Petal()); }

function loop() {
    if(!active) return; 
    requestAnimationFrame(loop);
    ctx.fillStyle='rgba(2, 1, 17, 0.2)'; 
    ctx.fillRect(0,0,canvas.width,canvas.height);
    
    if(Math.random()<0.05) {
        let x=Math.random()*canvas.width, y=Math.random()*canvas.height/2, c=colors[Math.floor(Math.random()*colors.length)];
        for(let i=0; i<50; i++) particles.push(new Part(x,y,c));
    }
    particles.forEach((p,i) => p.a<=0 ? particles.splice(i,1) : p.update());
    petals.forEach(p => p.update());
}

window.onresize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };