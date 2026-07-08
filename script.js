const loading = document.getElementById("loading");
const lockScreen = document.getElementById("lock-screen");
const envelopeScreen = document.getElementById("envelope-screen");
const main = document.getElementById("main");
const envelopeBtn = document.getElementById("envelope-btn");
const musicToggle = document.getElementById("music-toggle");
const bgm = document.getElementById("bgm");
const pageSound = document.getElementById("pageSound");
const typingText = document.getElementById("typing");

const CORRECT_PIN = "1303"; // 🔑 แก้ไขรหัสผ่านเข้าเว็บตรงนี้เลยครับ
let currentInput = "";
let isMusicPlaying = true;

// 1. จำลองการปิดหน้าโหลดสกรีน
window.addEventListener("load", () => {
    setTimeout(() => {
        loading.style.display = "none";
    }, 2500);
});

// 2. ระบบตรวจสอบ PIN Code
function pressKey(num) {
    if (currentInput.length < 4) {
        currentInput += num;
        updateDisplay();
    }
    if (currentInput.length === 4) {
        if (currentInput === CORRECT_PIN) {
            lockScreen.classList.add("hidden");
            envelopeScreen.classList.remove("hidden"); // ปลดล็อกแล้วส่งไปซองจดหมาย
            if (pageSound) pageSound.play().catch(() => {});
        } else {
            alert("รหัสผ่านไม่ถูกต้อง ลองใหม่อีกครั้งนะเธอ 🥺");
            clearCode();
        }
    }
}

function clearCode() { currentInput = ""; updateDisplay(); }
function updateDisplay() {
    let displayStr = "";
    for (let i = 0; i < 4; i++) {
        displayStr += (i < currentInput.length) ? "●" : "•";
    }
    document.getElementById("dots").innerText = displayStr;
}

// 3. ระบบคลิกเปิดซองจดหมายเพื่อโชว์เนื้อหาเว็บทั้งหมด
envelopeBtn.addEventListener("click", () => {
    envelopeScreen.classList.add("hidden");
    main.classList.remove("hidden");
    
    if (bgm) bgm.play().catch(() => {});
    initScratchCards(); 
    startTypingEffect(); // เริ่มกิมมิกตัวอักษรพิมพ์ทีละตัว
    setInterval(flowerRain, 550); // ฝนดอกไม้ตก
    setInterval(sparkleStar, 800); // ประกายสปาร์เคิลแวบวับ
});

// 4. กิมมิก: ปุ่มแผ่นซีดี หมุน/หยุดหมุน เพื่อควบคุมเพลง (Music Toggle)
musicToggle.addEventListener("click", () => {
    const statusText = document.querySelector(".music-status-text");
    if (isMusicPlaying) {
        bgm.pause();
        musicToggle.classList.remove("cd-playing");
        statusText.innerText = "MUSIC: OFF";
        isMusicPlaying = false;
    } else {
        bgm.play().catch(() => {});
        musicToggle.classList.add("cd-playing");
        statusText.innerText = "MUSIC: ON";
        isMusicPlaying = true;
    }
});

// 5. กิมมิกสติกเกอร์: คลิกแล้วเต้นดุ๊กดิ๊ก (Jiggle Effect)
function jiggle(element) {
    element.classList.add("jiggle-anim");
    setTimeout(() => {
        element.classList.remove("jiggle-anim");
    }, 500);
}

// 6. กิมมิก: ข้อความพิมพ์ทีละตัวอักษร (Typing Effect)
const loveQuote = "You are my favorite person in the whole universe 💖";
let quoteIndex = 0;
function startTypingEffect() {
    typingText.innerText = "";
    type();
}
function type() {
    if (quoteIndex < loveQuote.length) {
        typingText.innerText += loveQuote.charAt(quoteIndex);
        quoteIndex++;
        setTimeout(type, 90); // ความเร็วพิมพ์ตัวอักษร (90 มิลลิวินาที)
    }
}

// 7. ระบบการ์ดขูดลุ้นรูป (Scratch Card) พร้อมกิมมิกประกายไฟฟรุ้งฟริ้งขณะถูขูด
function initScratchCards() {
    const canvases = document.querySelectorAll('.scratch-canvas');
    
    canvases.forEach(canvas => {
        const ctx = canvas.getContext('2d');
        let isDrawing = false;

        // วาดแผ่นฟิล์มสีหวานถมทับภาพคู่ด้านหลังไว้ก่อน
        ctx.fillStyle = '#f0bec5';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 16px Kanit';
        ctx.textAlign = 'center';
        ctx.fillText('Scratch me ✨', canvas.width / 2, canvas.height / 2 + 5);

        function startScratch(e) { isDrawing = true; scratch(e); }
        function endScratch() { isDrawing = false; }
        
        function scratch(e) {
            if (!isDrawing) return;
            e.preventDefault();
            
            const rect = canvas.getBoundingClientRect();
            const x = (e.clientX || e.touches[0].clientX) - rect.left;
            const y = (e.clientY || e.touches[0].clientY) - rect.top;

            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(x, y, 22, 0, Math.PI * 2); // หัวแปรงลบขนาดรัศมี 22px
            ctx.fill();

            // ✨ เพิ่มกิมมิกเศษประกายฟรุ้งฟริ้งกระจายออกตามรอยขูดนิ้ว
            if(Math.random() > 0.6) {
                createScratchSparkle(e.clientX || e.touches[0].clientX, e.clientY || e.touches[0].clientY);
            }
        }

        canvas.addEventListener('mousedown', startScratch);
        canvas.addEventListener('mousemove', scratch);
        canvas.addEventListener('mouseup', endScratch);
        canvas.addEventListener('mouseleave', endScratch);

        canvas.addEventListener('touchstart', startScratch);
        canvas.addEventListener('touchmove', scratch);
        canvas.addEventListener('touchend', endScratch);
    });
}

function createScratchSparkle(clientX, clientY) {
    const sp = document.createElement("div");
    sp.innerText = "✨";
    sp.style.position = "fixed";
    sp.style.left = clientX + "px";
    sp.style.top = clientY + "px";
    sp.style.pointerEvents = "none";
    sp.style.zIndex = "200";
    sp.style.fontSize = "12px";
    
    sp.animate([
        { opacity: 1, transform: "translate(0, 0) scale(1)" },
        { opacity: 0, transform: `translate(${(Math.random() - 0.5) * 40}px, ${(Math.random() - 0.5) * 40}px) scale(0.2)` }
    ], { duration: 600, easing: "ease-out" });
    
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 600);
}

// 8. เอฟเฟกต์ฝนดอกไม้ร่วงโปรยปราย (`img/flower.png`)
function flowerRain(){
    const container = document.getElementById("flower-container");
    if(!container) return;
    const flower = document.createElement("img");
    flower.src = "img/flower.png"; /* 🌟 ดึงไฟล์รูปภาพดอกไม้ดั้งเดิมของคุณ */
    flower.style.position = "fixed";
    flower.style.top = "-50px";
    flower.style.left = Math.random() * 100 + "vw";
    flower.style.width = (20 + Math.random() * 25) + "px";
    flower.style.pointerEvents = "none";
    flower.style.zIndex = "1";

    flower.animate([
        { transform: "translateY(0) rotate(0deg)" },
        { transform: `translateY(105vh) rotate(${360 + Math.random() * 360}deg)` }
    ], { duration: 6000 + Math.random() * 4000, easing: "linear" });

    container.appendChild(flower);
    setTimeout(() => { flower.remove(); }, 9000);
}

// 9. เอฟเฟกต์ดวงดาวกะพริบระยิบระยับแผ่รอบตัวบอร์ด
function sparkleStar() {
    const container = document.getElementById("flower-container");
    if(!container) return;
    const star = document.createElement("div");
    star.innerText = "✨";
    star.style.position = "fixed";
    star.style.fontSize = (14 + Math.random() * 18) + "px";
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.pointerEvents = "none";
    star.style.zIndex = "2";
    star.style.opacity = "0";

    star.animate([
        { opacity: 0, transform: "scale(0.4)" },
        { opacity: 0.8, transform: "scale(1.2)" },
        { opacity: 0, transform: "scale(0.4)" }
    ], { duration: 1600 + Math.random() * 1000, easing: "ease-in-out" });

    container.appendChild(star);
    setTimeout(() => { star.remove(); }, 2600);
}