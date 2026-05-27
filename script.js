document.addEventListener('DOMContentLoaded', ()=>{
  const cfg = {duration:4000};
  let slides = [];
  let idx = 0;
  let playing = true;
  let cycleCount = 0;
  const layerA = document.getElementById('layerA');
  const layerB = document.getElementById('layerB');
  const playPause = document.getElementById('playPause');
  const letterOverlay = document.getElementById('letter-overlay');
  let slideshowInterval;
  let audioElement = document.getElementById('main-audio');

  function initSlides(){
    if(!slides.length) { 
      layerA.innerHTML = '<div class="caption">No slides found.</div>'; 
      return; 
    }
    // preload all images
    slides.forEach(s=>{ const img=new Image(); img.src = s.file; });
    showSlide(0, true);
    startSlideshow();
  }

  function startSlideshow(){
    if(slideshowInterval) clearInterval(slideshowInterval);
    slideshowInterval = setInterval(()=>{ 
      if(playing){
        idx = (idx + 1) % slides.length;
        showSlide(idx);
      }
    }, cfg.duration);
  }

  function checkIfFinished(){
    // If audio is playing, show letter when audio ends
    if(audioElement && audioElement.src){
      audioElement.addEventListener('ended', ()=>{
        playing = false;
        clearInterval(slideshowInterval);
        setTimeout(()=>{ showLetter(); }, 800);
      });
    }
  }

  // Try inline JSON first (works when opening file:// directly)
  const inline = document.getElementById('slides-data');
  if(inline){
    try{
      const parsed = JSON.parse(inline.textContent);
      slides = parsed.slides || [];
      initSlides();
      checkIfFinished();
      return;
    }catch(e){ console.warn('Could not parse inline slides JSON', e); }
  }

  // Otherwise try fetching images.json (works when served via http)
  fetch('images.json').then(r=>{
    if(!r.ok) throw new Error('HTTP error ' + r.status);
    return r.json();
  }).then(data=>{
    slides = data.slides || [];
    initSlides();
    checkIfFinished();
  }).catch(e=>{
    layerA.innerHTML = '<div class="caption">Could not load images.</div>';
    console.warn('Failed to load images.json', e);
  });

  function showSlide(next){
    const active = (idx % 2 === 0) ? layerA : layerB;
    const inactive = (idx % 2 === 0) ? layerB : layerA;
    const slide = slides[next];
    if(!slide) return;
    inactive.style.backgroundImage = `url("${slide.file}")`;
    inactive.innerHTML = '';
    inactive.classList.add('show');
    active.classList.remove('show');
  }

  function showLetter(){
    if(letterOverlay){
      letterOverlay.style.display = 'flex';
      letterOverlay.style.animation = 'fadeIn 0.8s ease';
    }
  }

  // Close letter when clicking the close button
  const closeLetterBtn = document.getElementById('close-letter-btn');
  if(closeLetterBtn){
    closeLetterBtn.addEventListener('click', ()=>{
      letterOverlay.style.display = 'none';
      // Reset and restart
      idx = 0;
      playing = true;
      showSlide(0);
      startSlideshow();
    });
  }

  // Close letter when clicking the wax seal
  const waxSeal = document.getElementById('wax-seal');
  if(waxSeal){
    waxSeal.addEventListener('click', ()=>{
      const letterPaper = document.getElementById('letter-paper');
      if(letterPaper){
        letterPaper.style.display = letterPaper.style.display === 'none' ? 'block' : 'none';
      }
    });
  }
});
