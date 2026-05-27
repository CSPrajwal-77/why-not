// Image files from the folder
const images = [
    "1779881499869.jpg",
    "1779881499890.jpg",
    "1779881499900.jpg",
    "1779881499910.jpg",
    "1779881499920.jpg",
    "1779881499929.jpg",
    "IMG-20260411-WA0003.jpg",
    "unnamed.jpg"
];

// Default captions mapping to each picture
const defaultCaptions = [
    "Oh, thinking about all our younger years... ❤️",
    "The sweetest little smile in the universe.",
    "A bundle of joy that made the world brighter.",
    "Look at those gorgeous eyes, filled with wonder.",
    "Growing up, but always carrying that magic.",
    "You have always been pure sunshine ☀️",
    "Every sweet childhood step leading to us.",
    "You're all that I want, you're my heaven on earth. &hearts;"
];

// Lyrics timed to Bryan Adams' "Heaven"
const lyricsData = [
    { time: 0.0, text: "♪ (Instrumental Intro) ♪" },
    { time: 13.0, text: "Oh, thinkin' about all our younger years..." },
    { time: 20.0, text: "There was only you and me" },
    { time: 25.5, text: "We were young and wild and free" },
    { time: 32.5, text: "Now nothin' can take you away from me" },
    { time: 39.5, text: "We've been down that road before" },
    { time: 45.5, text: "But that's over now, you keep me comin' back for more" },
    
    { time: 51.5, text: "Baby, you're all that I want" },
    { time: 57.5, text: "When you're lyin' here in my arms" },
    { time: 64.0, text: "I'm findin' it hard to believe" },
    { time: 69.5, text: "We're in heaven" },
    { time: 76.5, text: "And love is all that I need" },
    { time: 83.0, text: "And I found it there in your heart" },
    { time: 89.5, text: "It isn't too hard to see" },
    { time: 94.5, text: "We're in heaven" },
    
    { time: 101.5, text: "Oh, once in your life you find someone" },
    { time: 108.5, text: "Who will turn your world around" },
    { time: 113.5, text: "Bring you up when you're feelin' down" },
    { time: 120.0, text: "Yeah, nothin' could change what you mean to me" },
    { time: 127.5, text: "Oh, there's lots that I could say" },
    { time: 134.0, text: "But just hold me now, 'cause our love will light the way" },
    
    { time: 139.5, text: "Baby, you're all that I want" },
    { time: 146.0, text: "When you're lyin' here in my arms" },
    { time: 152.0, text: "I'm findin' it hard to believe" },
    { time: 158.0, text: "We're in heaven" },
    { time: 165.0, text: "And love is all that I need" },
    { time: 171.5, text: "And I found it there in your heart" },
    { time: 178.0, text: "It isn't too hard to see" },
    { time: 183.0, text: "We're in heaven" },
    
    { time: 189.5, text: "I've been waitin' for so long" },
    { time: 195.0, text: "For somethin' to arrive" },
    { time: 198.5, text: "For love to come along" },
    { time: 202.0, text: "Now our dreams are comin' true" },
    { time: 208.0, text: "Through the good times and the bad" },
    { time: 213.5, text: "Yeah, I'll be standin' there by you" },
    
    { time: 220.0, text: "♪ (Guitar Solo) ♪" },
    
    { time: 241.5, text: "Baby, you're all that I want" },
    { time: 248.0, text: "When you're lyin' here in my arms" },
    { time: 254.0, text: "I'm findin' it hard to believe" },
    { time: 260.0, text: "We're in heaven" },
    { time: 267.0, text: "And love is all that I need" },
    { time: 273.5, text: "And I found it there in your heart" },
    { time: 280.0, text: "It isn't too hard to see" },
    { time: 285.0, text: "We're in heaven" },
    
    { time: 291.0, text: "Heaven..." },
    { time: 297.0, text: "Ooh, baby..." },
    { time: 303.0, text: "We're in heaven..." },
    { time: 310.0, text: "♪ (Outro / Fade Out) ♪" }
];

// Mapping slides to key timestamps of the song for cinematic flow
const slideTimings = [
    0.0,    // Slide 1: Intro (0.0s)
    13.0,   // Slide 2: Verse 1 (13.0s)
    51.5,   // Slide 3: Chorus 1 (51.5s)
    101.5,  // Slide 4: Verse 2 (101.5s)
    139.5,  // Slide 5: Chorus 2 (139.5s)
    189.5,  // Slide 6: Bridge (189.5s)
    220.0,  // Slide 7: Guitar Solo (220.0s)
    241.5   // Slide 8: Final Chorus (241.5s)
];

// App States
let currentSlide = 0;
let isPlaying = false;
let isAudioLoaded = false;
let lyrics = [...lyricsData];
let captions = [...defaultCaptions];
let lyricOffset = 0; // seconds to add to currentTime
let noAudioInterval = null;
let currentTransition = 'fade';

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const presentationScreen = document.getElementById('presentation-screen');
const audioInput = document.getElementById('audio-input');
const fileNameDisplay = document.getElementById('file-name-display');
const startBtn = document.getElementById('start-btn');
const skipAudioBtn = document.getElementById('skip-audio-btn');
const resetBtn = document.getElementById('reset-btn');

const slideWrapper = document.getElementById('slide-wrapper');
const lyricText = document.getElementById('lyric-text');
const currentCaption = document.getElementById('current-caption');
const slideIndicator = document.getElementById('slide-indicator');
const lyricsScrollContainer = document.getElementById('lyrics-scroll-container');
const offsetSlider = document.getElementById('offset-slider');
const offsetVal = document.getElementById('offset-val');
const transitionSelect = document.getElementById('transition-select');

const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const themeBtn = document.getElementById('theme-btn');
const fullscreenBtn = document.getElementById('fullscreen-btn');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationTimeEl = document.getElementById('duration-time');

const mainAudio = document.getElementById('main-audio');

// Tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

// Captions / Letter Editor
const captionsEditorList = document.getElementById('captions-editor-list');
const letterTitle = document.getElementById('letter-title');
const letterText = document.getElementById('letter-text');
const saveLetterBtn = document.getElementById('save-letter-btn');

// Love Letter Envelope
const letterOverlay = document.getElementById('letter-overlay');
const envelopeWrapper = document.querySelector('.envelope-wrapper');
const waxSeal = document.getElementById('wax-seal');
const closeLetterBtn = document.getElementById('close-letter-btn');
const letterPaper = document.getElementById('letter-paper');
const letterDispTitle = document.getElementById('letter-disp-title');
const letterDispBody = document.getElementById('letter-disp-body');

/* --- LOCAL STORAGE INITIALIZATION --- */
function loadSavedData() {
    const savedCaptions = localStorage.getItem('heaven_captions');
    if (savedCaptions) {
        captions = JSON.parse(savedCaptions);
    }
    const savedLetterTitle = localStorage.getItem('heaven_letter_title');
    const savedLetterBody = localStorage.getItem('heaven_letter_body');
    if (savedLetterTitle) letterTitle.value = savedLetterTitle;
    if (savedLetterBody) letterText.value = savedLetterBody;
    
    // Set text overlay values
    letterDispTitle.innerText = letterTitle.value;
    letterDispBody.innerText = letterText.value;
}

function saveCaptions() {
    localStorage.setItem('heaven_captions', JSON.stringify(captions));
}

function saveLetter() {
    localStorage.setItem('heaven_letter_title', letterTitle.value);
    localStorage.setItem('heaven_letter_body', letterText.value);
    letterDispTitle.innerText = letterTitle.value;
    letterDispBody.innerText = letterText.value;
    
    // Add glowing hearts trigger to celebrate save
    triggerHeartExplosion(window.innerWidth / 2, window.innerHeight / 2, 30);
}
/* --- AUTO LOAD AUDIO IF AVAILABLE --- */
function autoLoadAudio() {
    const filename = "Byan_Adams_-_Heaven_(mp3.pm).mp3";
    mainAudio.src = filename;
    isAudioLoaded = true;
    
    // Set initial lyrics and slide display
    syncLyricsToTime(0);
    syncSlideToTime(0);
}

/* --- SETUP INITIAL VIEW --- */
function init() {
    loadSavedData();
    renderSlides();
    renderLyricsList();
    renderCaptionsEditor();
    setupCanvas();
    autoLoadAudio();
    
    // Listeners for audio uploading
    audioInput.addEventListener('change', handleAudioUpload);
    
    // Screen togglers
    startBtn.addEventListener('click', () => startPresentation(true));
    skipAudioBtn.addEventListener('click', () => startPresentation(false));
    resetBtn.addEventListener('click', exitPresentation);
    
    // Audio controller triggers
    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // Audio element bindings
    mainAudio.addEventListener('timeupdate', updateAudioProgress);
    mainAudio.addEventListener('loadedmetadata', () => {
        durationTimeEl.innerText = formatTime(mainAudio.duration);
    });
    mainAudio.addEventListener('ended', handleAudioEnded);
    
    progressContainer.addEventListener('click', scrubAudio);
    
    // Offset slider binding
    offsetSlider.addEventListener('input', (e) => {
        lyricOffset = parseFloat(e.target.value);
        offsetVal.innerText = `${lyricOffset > 0 ? '+' : ''}${lyricOffset.toFixed(1)}s`;
    });
    
    // Transition picker
    transitionSelect.addEventListener('change', (e) => {
        currentTransition = e.target.value;
        updateSlideTransitions();
    });
    
    // Theme transition button (cycles transition modes)
    themeBtn.addEventListener('click', () => {
        const modes = ['fade', 'kenburns', 'slide'];
        let idx = modes.indexOf(currentTransition);
        idx = (idx + 1) % modes.length;
        currentTransition = modes[idx];
        transitionSelect.value = currentTransition;
        updateSlideTransitions();
    });
    
    // Tab switching logic
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
        });
    });

    // Save buttons
    saveLetterBtn.addEventListener('click', saveLetter);
    
    // Wax Seal Envelope click interaction
    waxSeal.addEventListener('click', () => {
        envelopeWrapper.classList.add('open');
    });
    
    closeLetterBtn.addEventListener('click', () => {
        envelopeWrapper.classList.remove('open');
        setTimeout(() => {
            letterOverlay.classList.remove('active');
        }, 600); // match transition
    });

    fullscreenBtn.addEventListener('click', toggleFullscreen);
    
    // Add click hearts to slideshow viewport
    document.querySelector('.slides-viewport').addEventListener('click', (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        triggerViewportHearts(x, y);
    });
}

/* --- RENDER SLIDES & CONTROLS --- */
function renderSlides() {
    slideWrapper.innerHTML = '';
    images.forEach((imgSrc, idx) => {
        const slide = document.createElement('div');
        slide.className = `slide-item ${currentTransition} ${idx === 0 ? 'active' : ''}`;
        slide.dataset.index = idx;
        
        // Dynamic Aspect Ratio structure:
        // Background blurred image (stretched to fill the container)
        const backdrop = document.createElement('div');
        backdrop.className = 'slide-backdrop';
        backdrop.style.backgroundImage = `url('${imgSrc}')`;
        
        // Foreground image containing the actual aspect ratio cleanly
        const img = document.createElement('img');
        img.className = 'slide-img';
        img.src = imgSrc;
        img.alt = `Childhood photo ${idx + 1}`;
        
        slide.appendChild(backdrop);
        slide.appendChild(img);
        slideWrapper.appendChild(slide);
    });
    updateSlideDisplay();
}

function updateSlideTransitions() {
    const slides = document.querySelectorAll('.slide-item');
    slides.forEach(slide => {
        slide.className = `slide-item ${currentTransition} ${parseInt(slide.dataset.index) === currentSlide ? 'active' : ''}`;
    });
}

function renderLyricsList() {
    lyricsScrollContainer.innerHTML = '';
    lyrics.forEach((lyric, idx) => {
        const line = document.createElement('div');
        line.className = 'lyrics-line';
        line.innerText = lyric.text;
        line.dataset.index = idx;
        line.addEventListener('click', () => {
            if (isAudioLoaded) {
                mainAudio.currentTime = lyric.time - lyricOffset;
                if (!isPlaying) togglePlay();
            } else {
                // If no audio, just switch slide depending on lyrics
                jumpToLyricSlide(lyric.time);
            }
        });
        lyricsScrollContainer.appendChild(line);
    });
}

function renderCaptionsEditor() {
    captionsEditorList.innerHTML = '';
    images.forEach((imgSrc, idx) => {
        const row = document.createElement('div');
        row.className = 'caption-edit-row';
        
        const thumb = document.createElement('img');
        thumb.className = 'caption-thumbnail';
        thumb.src = imgSrc;
        
        const inputCol = document.createElement('div');
        inputCol.className = 'caption-input-col';
        
        const label = document.createElement('label');
        label.innerText = `Photo #${idx + 1}`;
        
        const input = document.createElement('input');
        input.type = 'text';
        input.value = captions[idx];
        input.dataset.index = idx;
        input.addEventListener('input', (e) => {
            captions[idx] = e.target.value;
            saveCaptions();
            if (currentSlide === idx) {
                currentCaption.innerHTML = captions[idx];
            }
        });
        
        inputCol.appendChild(label);
        inputCol.appendChild(input);
        row.appendChild(thumb);
        row.appendChild(inputCol);
        captionsEditorList.appendChild(row);
    });
}

/* --- AUDIO UPLOADER HANDLER --- */
function handleAudioUpload(e) {
    const file = e.target.files[0];
    if (file) {
        fileNameDisplay.innerText = file.name;
        const fileURL = URL.createObjectURL(file);
        mainAudio.src = fileURL;
        isAudioLoaded = true;
        startBtn.disabled = false;
        startBtn.innerText = "Start Presentation";
    }
}

/* --- PRESENTATION CONTROLS --- */
function startPresentation(useAudio) {
    welcomeScreen.classList.remove('active');
    presentationScreen.classList.add('active');
    
    currentSlide = 0;
    updateSlideDisplay();
    
    if (useAudio && isAudioLoaded) {
        mainAudio.play()
            .then(() => {
                isPlaying = true;
                updatePlayButtonUI();
            })
            .catch(err => {
                console.error("Audio playback error:", err);
                startNoAudioLoop();
            });
    } else {
        isAudioLoaded = false;
        startNoAudioLoop();
    }
}

function exitPresentation() {
    mainAudio.pause();
    isPlaying = false;
    updatePlayButtonUI();
    stopNoAudioLoop();
    
    presentationScreen.classList.remove('active');
    welcomeScreen.classList.add('active');
}

function togglePlay() {
    if (isAudioLoaded) {
        if (isPlaying) {
            mainAudio.pause();
            isPlaying = false;
        } else {
            mainAudio.play();
            isPlaying = true;
        }
        updatePlayButtonUI();
    } else {
        if (isPlaying) {
            stopNoAudioLoop();
        } else {
            startNoAudioLoop();
        }
    }
}

function updatePlayButtonUI() {
    const playIcon = playBtn.querySelector('.play-icon');
    const pauseIcon = playBtn.querySelector('.pause-icon');
    
    if (isPlaying) {
        playIcon.classList.add('hidden');
        pauseIcon.classList.remove('hidden');
    } else {
        playIcon.classList.remove('hidden');
        pauseIcon.classList.add('hidden');
    }
}

/* --- SYNC & PROGRESS UPDATE LOGIC --- */
function updateAudioProgress() {
    const rawTime = mainAudio.currentTime;
    const adjustedTime = rawTime + lyricOffset;
    
    // Update progress bar
    const pct = (rawTime / mainAudio.duration) * 100;
    progressBar.style.width = `${pct}%`;
    
    currentTimeEl.innerText = formatTime(rawTime);
    
    // 1. Sync Slide depending on time
    syncSlideToTime(adjustedTime);
    
    // 2. Sync Lyrics depending on time
    syncLyricsToTime(adjustedTime);
}

function syncSlideToTime(time) {
    // Find the latest slide timestamp that is less than or equal to current time
    let targetSlide = 0;
    for (let i = slideTimings.length - 1; i >= 0; i--) {
        if (time >= slideTimings[i]) {
            targetSlide = i;
            break;
        }
    }
    
    if (targetSlide !== currentSlide) {
        currentSlide = targetSlide;
        updateSlideDisplay();
    }
}

function syncLyricsToTime(time) {
    let activeIdx = 0;
    for (let i = lyrics.length - 1; i >= 0; i--) {
        if (time >= lyrics[i].time) {
            activeIdx = i;
            break;
        }
    }
    
    // Highlight the lyric text in the viewport overlay
    const currentText = lyrics[activeIdx].text;
    if (lyricText.innerText !== currentText) {
        lyricText.classList.remove('lyric-line-active');
        setTimeout(() => {
            lyricText.innerText = currentText;
            lyricText.classList.add('lyric-line-active');
        }, 150);
    }
    
    // Highlight inside the scrolling lyric tab list
    const lyricLines = lyricsScrollContainer.querySelectorAll('.lyrics-line');
    lyricLines.forEach(line => line.classList.remove('active'));
    
    const activeLine = lyricLines[activeIdx];
    if (activeLine) {
        activeLine.classList.add('active');
        // Scroll lyric line into view gently
        const containerHeight = lyricsScrollContainer.clientHeight;
        const lineTop = activeLine.offsetTop;
        const lineHeight = activeLine.clientHeight;
        lyricsScrollContainer.scrollTop = lineTop - (containerHeight / 2) + (lineHeight / 2);
    }
}

function scrubAudio(e) {
    if (!isAudioLoaded) return;
    const rect = progressContainer.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const pct = clickX / width;
    
    mainAudio.currentTime = pct * mainAudio.duration;
    updateAudioProgress();
}

function handleAudioEnded() {
    isPlaying = false;
    updatePlayButtonUI();
    // Open Love Letter as final reward!
    openLoveLetter();
}

function openLoveLetter() {
    envelopeWrapper.classList.remove('open'); // reset envelope state
    letterOverlay.classList.add('active');
    triggerHeartExplosion(window.innerWidth / 2, window.innerHeight / 2, 40);
}

/* --- MANUAL NAVIGATION --- */
function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlideDisplay();
        syncAudioToSlide();
    }
}

function nextSlide() {
    if (currentSlide < images.length - 1) {
        currentSlide++;
        updateSlideDisplay();
        syncAudioToSlide();
    } else {
        // Open love letter if next clicked on last slide
        openLoveLetter();
    }
}

function updateSlideDisplay() {
    const slides = document.querySelectorAll('.slide-item');
    slides.forEach((slide, idx) => {
        if (idx === currentSlide) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });
    
    currentCaption.innerHTML = captions[currentSlide] || "Memory Lane";
    slideIndicator.innerText = `${currentSlide + 1} / ${images.length}`;
}

function syncAudioToSlide() {
    if (isAudioLoaded) {
        const targetTime = slideTimings[currentSlide] - lyricOffset;
        mainAudio.currentTime = Math.max(0, targetTime);
        updateAudioProgress();
    } else {
        // Just highlight the appropriate lyric
        const targetTime = slideTimings[currentSlide];
        syncLyricsToTime(targetTime);
    }
}

function jumpToLyricSlide(time) {
    syncSlideToTime(time);
    syncLyricsToTime(time);
}

/* --- NO AUDIO SLIDESHOW FALLBACK --- */
function startNoAudioLoop() {
    isPlaying = true;
    updatePlayButtonUI();
    
    let simulatedTime = slideTimings[currentSlide];
    
    // Simulate audio tick every 1 second
    noAudioInterval = setInterval(() => {
        simulatedTime += 1;
        // Total dummy song duration limit is 315 seconds (end of lyrics)
        if (simulatedTime >= 315) {
            stopNoAudioLoop();
            openLoveLetter();
            return;
        }
        
        // Progress display updates
        const pct = (simulatedTime / 315) * 100;
        progressBar.style.width = `${pct}%`;
        currentTimeEl.innerText = formatTime(simulatedTime);
        durationTimeEl.innerText = formatTime(315);
        
        syncSlideToTime(simulatedTime);
        syncLyricsToTime(simulatedTime);
    }, 1000);
}

function stopNoAudioLoop() {
    isPlaying = false;
    updatePlayButtonUI();
    if (noAudioInterval) {
        clearInterval(noAudioInterval);
        noAudioInterval = null;
    }
}

/* --- HELPERS --- */
function formatTime(secs) {
    if (isNaN(secs)) return "0:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.error(`Error enabling full-screen mode: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

/* --- CANVAS HEART PARTICLE SYSTEM --- */
let canvas, ctx;
let particles = [];

function setupCanvas() {
    canvas = document.getElementById('heart-canvas');
    ctx = canvas.getContext('2d');
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Start animation loop
    requestAnimationFrame(animateParticles);
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

class Particle {
    constructor(x, y, isExplosion = false) {
        this.x = x || Math.random() * canvas.width;
        this.y = y || canvas.height + 20;
        
        this.size = Math.random() * 15 + (isExplosion ? 8 : 5);
        this.speedY = isExplosion ? (Math.random() * 6 - 3) : -(Math.random() * 1.5 + 0.5);
        this.speedX = isExplosion ? (Math.random() * 6 - 3) : (Math.random() * 1 - 0.5);
        this.amplitude = Math.random() * 1.5 + 0.5;
        this.frequency = Math.random() * 0.02 + 0.005;
        this.rotationSpeed = Math.random() * 0.02 - 0.01;
        this.angle = Math.random() * Math.PI * 2;
        
        // Colors: warm glowing pinks, reds, golds
        const colors = [
            'rgba(214, 60, 94, opacity)',
            'rgba(244, 63, 94, opacity)',
            'rgba(251, 113, 133, opacity)',
            'rgba(245, 158, 11, opacity)'
        ];
        this.colorTemplate = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = 1;
        this.decay = isExplosion ? (Math.random() * 0.015 + 0.008) : (Math.random() * 0.004 + 0.002);
    }
    
    update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y * this.frequency) * this.amplitude;
        this.angle += this.rotationSpeed;
        this.alpha -= this.decay;
    }
    
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        
        ctx.fillStyle = this.colorTemplate.replace('opacity', this.alpha);
        
        // Draw Heart shape
        ctx.beginPath();
        const d = this.size;
        ctx.moveTo(0, -d / 4);
        ctx.bezierCurveTo(-d/2, -d/2, -d, -d/4, -d, d/4);
        ctx.bezierCurveTo(-d, d/2, -d/2, d*0.75, 0, d);
        ctx.bezierCurveTo(d/2, d*0.75, d, d/2, d, d/4);
        ctx.bezierCurveTo(d, -d/4, d/2, -d/2, 0, -d/4);
        ctx.closePath();
        ctx.fill();
        
        ctx.restore();
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Spawn new background particles occasionally
    // Spawn faster if song is playing
    const spawnRate = isPlaying ? 0.06 : 0.015;
    if (Math.random() < spawnRate && particles.length < 150) {
        particles.push(new Particle());
    }
    
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        p.draw();
        
        if (p.alpha <= 0 || p.y < -50 || p.x < -50 || p.x > canvas.width + 50) {
            particles.splice(i, 1);
        }
    }
    
    requestAnimationFrame(animateParticles);
}

// Particle explosion
function triggerHeartExplosion(x, y, count = 25) {
    for (let i = 0; i < count; i++) {
        particles.push(new Particle(x, y, true));
    }
}

// Sparkle Hearts on slides viewport click
function triggerViewportHearts(x, y) {
    // Generate actual particle effect
    triggerHeartExplosion(x, y + window.scrollY, 12);
    
    // Generate DOM element floating heart
    const container = document.getElementById('click-hearts-container');
    const heart = document.createElement('div');
    heart.className = 'sparkle-heart';
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
    
    container.appendChild(heart);
    setTimeout(() => {
        heart.remove();
    }, 1200);
}

// Initialize when DOM loaded
document.addEventListener('DOMContentLoaded', init);
