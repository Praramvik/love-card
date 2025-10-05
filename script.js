// Images & messages
const images = ["images/pic1.jpg", "images/pic2.jpg", "images/pic3.jpg"];
const texts = ["You make my heart smile ❤️","Your laugh is my favorite sound 😘","Every day with you is special 💕"];

let current = 0;
let musicStarted = false;

const cardImage = document.getElementById('cardImage');
const cardText = document.getElementById('cardText');
const nextBtn = document.getElementById('nextBtn');
const confettiContainer = document.getElementById('confetti');
const loveMusic = document.getElementById('loveMusic');
const magicBg = document.getElementById('magicBackground');

// Next button click
nextBtn.addEventListener('click', () => {
  if(!musicStarted){ loveMusic.play(); musicStarted = true; }

  current++;
  if(current >= images.length) current = 0;
  showPage(current);

  floatHearts(15);
  launchMagicParticles(5);
  if(current === images.length - 1) launchConfetti(100);
});

// Show page with slide
function showPage(index){
  cardImage.classList.remove('slide'); cardText.classList.remove('slide');
  cardImage.style.opacity = 0; cardText.style.opacity = 0;

  setTimeout(()=>{
    cardImage.src = images[index];
    cardText.textContent = texts[index];
    cardImage.classList.add('slide'); cardText.classList.add('slide');
    cardImage.style.opacity = 1; cardText.style.opacity = 1;
  },100);
}

// Confetti
function launchConfetti(amount){
  for(let i=0;i<amount;i++){
    const c=document.createElement('div'); c.classList.add('confetti');
    c.style.left = Math.random()*window.innerWidth+"px";
    c.style.backgroundColor = `hsl(${Math.random()*360},100%,50%)`;
    confettiContainer.appendChild(c);
    setTimeout(()=>{c.remove();},3000);
  }
}

// Floating hearts
function floatHearts(amount){
  for(let i=0;i<amount;i++){
    const h=document.createElement('div'); h.classList.add('heart');
    h.style.left = Math.random()*window.innerWidth+"px";
    document.body.appendChild(h);
    setTimeout(()=>{h.remove();},3000);
  }
}

// Magic particle hearts behind card
function launchMagicParticles(amount){
  for(let i=0;i<amount;i++){
    const p=document.createElement('div'); p.classList.add('heart');
    p.style.width = p.style.height = Math.random()*10+5+"px";
    p.style.left = Math.random()*window.innerWidth+"px";
    p.style.top = Math.random()*window.innerHeight+"px";
    magicBg.appendChild(p);
    setTimeout(()=>{p.remove();},4000);
  }
}

// Optional: continuously spawn tiny hearts
setInterval(()=>{ launchMagicParticles(2); },800);