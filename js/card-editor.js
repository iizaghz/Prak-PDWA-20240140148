document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. LIVE PREVIEW LOGIC (Form -> Card)
  // ==========================================
  const inputs = {
    fullName: document.getElementById('fullName'),
    jobTitle: document.getElementById('jobTitle'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    website: document.getElementById('website')
  };

  const preview = {
    fullName: document.getElementById('previewName'),
    jobTitle: document.getElementById('previewTitle'),
    email: document.getElementById('previewEmail'),
    phone: document.getElementById('previewPhone'),
    website: document.getElementById('previewWebsite')
  };

  const fallbacks = {
    fullName: 'Your Name',
    jobTitle: 'Your Title',
    email: 'email@example.com',
    phone: '+1 234 567 890',
    website: 'www.website.com'
  };

  for (const key in inputs) {
    if (inputs[key] && preview[key]) {
      inputs[key].addEventListener('input', (e) => {
        const value = e.target.value.trim();
        preview[key].textContent = value || fallbacks[key];
      });
    }
  }

  // ==========================================
  // 2. TAB SWITCHING (Info <-> Style)
  // ==========================================
  const tabInfo = document.getElementById('tabInfo');
  const tabStyle = document.getElementById('tabStyle');
  const panelInfo = document.getElementById('panelInfo');
  const panelStyle = document.getElementById('panelStyle');

  if (tabInfo && tabStyle && panelInfo && panelStyle) {
    tabInfo.addEventListener('click', () => {
      tabInfo.classList.replace('text-on-surface-variant', 'text-primary');
      tabInfo.classList.replace('font-medium', 'font-bold');
      tabInfo.classList.add('border-b-2', 'border-primary');
      
      tabStyle.classList.replace('text-primary', 'text-on-surface-variant');
      tabStyle.classList.replace('font-bold', 'font-medium');
      tabStyle.classList.remove('border-b-2', 'border-primary');

      panelInfo.classList.remove('hidden');
      panelStyle.classList.add('hidden');
    });

    tabStyle.addEventListener('click', () => {
      tabStyle.classList.replace('text-on-surface-variant', 'text-primary');
      tabStyle.classList.replace('font-medium', 'font-bold');
      tabStyle.classList.add('border-b-2', 'border-primary');
      
      tabInfo.classList.replace('text-primary', 'text-on-surface-variant');
      tabInfo.classList.replace('font-bold', 'font-medium');
      tabInfo.classList.remove('border-b-2', 'border-primary');

      panelStyle.classList.remove('hidden');
      panelInfo.classList.add('hidden');
    });
  }

  // ==========================================
  // 3. LOGO UPLOAD
  // ==========================================
  const logoUploadBtn = document.getElementById('logoUploadBtn');
  const logoInput = document.getElementById('logoInput');
  const cardLogoIcon = document.getElementById('cardLogoIcon');
  const cardLogoImg = document.getElementById('cardLogoImg');
  const cardBackLogoIcon = document.getElementById('cardBackLogoIcon');
  const cardBackLogoImg = document.getElementById('cardBackLogoImg');

  if (logoUploadBtn && logoInput) {
    logoUploadBtn.addEventListener('click', () => logoInput.click());
    
    logoInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const imgData = e.target.result;
          
          if(cardLogoImg) {
            cardLogoImg.src = imgData;
            cardLogoImg.classList.remove('hidden');
            if(cardLogoIcon) cardLogoIcon.classList.add('hidden');
          }
          
          logoUploadBtn.querySelector('span:last-child').textContent = file.name;
          logoUploadBtn.classList.add('border-primary', 'bg-primary/5');
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // ==========================================
  // 4. TEMPLATE THEMES
  // ==========================================
  const cardFront = document.getElementById('cardFront');
  const cardBack = document.getElementById('cardBack');
  const templateButtons = document.querySelectorAll('.template-btn');

  const themes = {
    minimal: {
      frontClass: 'card-inner w-full max-w-[500px] aspect-[1.6/1] bg-[#0a0a0a] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.7)] relative p-8 flex flex-col justify-between transition-all duration-500 border border-white/10',
      backClass: 'card-inner w-full max-w-[500px] aspect-[1.6/1] bg-[#050505] rounded-2xl overflow-hidden shadow-2xl relative flex items-center justify-center transition-all duration-500 border border-white/5',
      textColor: 'text-white',
      mutedText: 'text-white/50',
      iconColor: 'text-white/60'
    },
    modern: {
      frontClass: 'card-inner w-full max-w-[500px] aspect-[1.6/1] bg-gradient-to-br from-blue-900 to-indigo-950 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(59,130,246,0.5)] relative p-8 flex flex-col justify-between transition-all duration-500 border-2 border-blue-400/50',
      backClass: 'card-inner w-full max-w-[500px] aspect-[1.6/1] bg-gradient-to-bl from-blue-800 to-slate-900 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(59,130,246,0.5)] relative flex items-center justify-center transition-all duration-500 border-2 border-blue-400/50',
      textColor: 'text-blue-100',
      mutedText: 'text-blue-300',
      iconColor: 'text-blue-400'
    },
    luxury: {
      frontClass: 'card-inner w-full max-w-[500px] aspect-[1.6/1] bg-gradient-to-bl from-zinc-900 to-black rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative p-8 flex flex-col justify-between transition-all duration-500 border-l-4 border-l-[#d4af37] border-y border-r border-[#d4af37]/20',
      backClass: 'card-inner w-full max-w-[500px] aspect-[1.6/1] bg-[repeating-linear-gradient(45deg,#000,#000_5px,#111_5px,#111_10px)] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative flex items-center justify-center transition-all duration-500 border border-[#d4af37]/40',
      textColor: 'text-[#d4af37]',
      mutedText: 'text-gray-400',
      iconColor: 'text-[#d4af37]'
    },
    creative: {
      frontClass: 'card-inner w-full max-w-[500px] aspect-[1.6/1] bg-gradient-to-br from-violet-900 to-fuchsia-900 rounded-3xl overflow-hidden shadow-2xl relative p-8 flex flex-col justify-between transition-all duration-500 border border-white/20',
      backClass: 'card-inner w-full max-w-[500px] aspect-[1.6/1] bg-gradient-to-tr from-fuchsia-900 to-rose-900 rounded-3xl overflow-hidden shadow-2xl relative flex items-center justify-center transition-all duration-500 border border-white/10',
      textColor: 'text-white',
      mutedText: 'text-fuchsia-200',
      iconColor: 'text-violet-300'
    },
    clean: {
      frontClass: 'card-inner w-full max-w-[500px] aspect-[1.6/1] bg-white rounded-lg overflow-hidden shadow-lg relative p-8 flex flex-col justify-between transition-all duration-500 border border-slate-300',
      backClass: 'card-inner w-full max-w-[500px] aspect-[1.6/1] bg-slate-100 rounded-lg overflow-hidden shadow-lg relative flex items-center justify-center transition-all duration-500 border border-slate-300',
      textColor: 'text-slate-900',
      mutedText: 'text-slate-600',
      iconColor: 'text-slate-500'
    }
  };

  templateButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      templateButtons.forEach(b => {
        b.classList.remove('ring-2', 'ring-primary', 'ring-offset-2');
        b.textContent = "Use Template";
      });
      e.target.classList.add('ring-2', 'ring-primary', 'ring-offset-2');
      e.target.textContent = "Applied";

      const themeName = e.target.getAttribute('data-theme');
      const theme = themes[themeName];
      if (!theme) return;

      if(cardFront) cardFront.className = theme.frontClass;
      if(cardBack) cardBack.className = theme.backClass;

      if(preview.fullName) preview.fullName.className = `text-2xl font-bold tracking-tight ${theme.textColor} transition-colors`;
      if(preview.jobTitle) preview.jobTitle.className = `font-label-sm text-label-sm ${theme.mutedText} transition-colors`;
      
      const contactRows = cardFront.querySelectorAll('.space-y-1 > div');
      contactRows.forEach(row => {
        row.className = `flex items-center gap-3 font-label-sm text-label-sm ${theme.iconColor} transition-colors`;
      });
      
      const cardifyBackText = cardBack.querySelector('span.tracking-widest');
      if(cardifyBackText) cardifyBackText.className = `font-display-xl text-[32px] tracking-widest uppercase opacity-80 ${theme.textColor} transition-colors`;
      
      if(cardBackLogoIcon) cardBackLogoIcon.className = `material-symbols-outlined text-[48px] ${theme.textColor} transition-colors`;
      if(cardLogoIcon) cardLogoIcon.className = `material-symbols-outlined text-[28px] ${theme.textColor} transition-colors`;
    });
  });

  // ==========================================
  // 5. BRAND COLOR SWITCHER
  // ==========================================
  const colorBtns = document.querySelectorAll('.color-btn');
  const frontOrb = document.getElementById('frontOrb');
  const backOverlay = document.getElementById('backOverlay');

  colorBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      colorBtns.forEach(b => b.classList.remove('ring-2', 'ring-offset-2'));
      e.target.classList.add('ring-2', 'ring-offset-2');
      
      const color = e.target.getAttribute('data-color');
      let actualColor = color;
      
      if (color === 'primary') actualColor = '#0058be';
      if (color === 'secondary') actualColor = '#6b38d4';
      if (color === 'tertiary') actualColor = '#006577';
      
      if(frontOrb) {
        frontOrb.style.backgroundColor = actualColor;
        frontOrb.style.opacity = '0.6';
      }
      if(backOverlay) {
        backOverlay.style.backgroundColor = actualColor;
        backOverlay.style.opacity = '0.4'; 
      }
      
      const allIcons = document.querySelectorAll('#cardFront .material-symbols-outlined, #cardBack .material-symbols-outlined');
      allIcons.forEach(icon => {
        icon.style.color = actualColor;
      });
      
      if(preview.fullName) preview.fullName.style.textShadow = `0 0 20px ${actualColor}80`;
    });
  });

  const customColorInput = document.getElementById('customColorInput');
  const customColorLabel = document.getElementById('customColorLabel');

  if (customColorInput) {
    customColorInput.addEventListener('input', (e) => {
      const actualColor = e.target.value;
      
      colorBtns.forEach(b => b.classList.remove('ring-2', 'ring-offset-2'));
      
      if (customColorLabel) {
        customColorLabel.style.backgroundColor = actualColor;
        customColorLabel.classList.remove('border-outline-variant', 'border-dashed');
        customColorLabel.style.borderColor = actualColor;
        customColorLabel.classList.add('ring-2', 'ring-offset-2', `ring-[${actualColor}]`);
      }

      if(frontOrb) {
        frontOrb.style.backgroundColor = actualColor;
        frontOrb.style.opacity = '0.6';
      }
      if(backOverlay) {
        backOverlay.style.backgroundColor = actualColor;
        backOverlay.style.opacity = '0.4'; 
      }
      
      const allIcons = document.querySelectorAll('#cardFront .material-symbols-outlined, #cardBack .material-symbols-outlined');
      allIcons.forEach(icon => {
        icon.style.color = actualColor;
      });
      
      if(preview.fullName) preview.fullName.style.textShadow = `0 0 20px ${actualColor}80`;
    });
  }

  // ==========================================
  // 6. RESPONSIVE PREVIEW
  // ==========================================
  const deviceBtns = document.querySelectorAll('.device-btn');
  const cardContainer = document.getElementById('cardContainer');

  deviceBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Style active button
      deviceBtns.forEach(b => {
        b.className = 'device-btn px-4 py-2 rounded-full flex items-center gap-2 text-on-surface-variant hover:text-on-surface';
      });
      const targetBtn = e.currentTarget;
      targetBtn.className = 'device-btn bg-white px-4 py-2 rounded-full shadow-sm flex items-center gap-2 text-on-surface';

      const device = targetBtn.getAttribute('data-device');
      
      if(cardContainer) {
        cardContainer.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        if (device === 'mobile') {
          cardContainer.style.transform = 'scale(0.65)';
          cardContainer.style.transformOrigin = 'top center';
          // Simulate Phone Body
          cardContainer.style.backgroundColor = '#0f172a';
          cardContainer.style.borderRadius = '60px';
          cardContainer.style.padding = '60px 20px';
          cardContainer.style.border = '16px solid #1e293b'; 
          cardContainer.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.5)';
        } else if (device === 'tablet') {
          cardContainer.style.transform = 'scale(0.85)';
          cardContainer.style.transformOrigin = 'top center';
          // Simulate Tablet Body
          cardContainer.style.backgroundColor = '#f8fafc';
          cardContainer.style.borderRadius = '32px';
          cardContainer.style.padding = '48px';
          cardContainer.style.border = '12px solid #e2e8f0';
          cardContainer.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
        } else {
          // Normal Desktop View
          cardContainer.style.transform = 'scale(1)';
          cardContainer.style.transformOrigin = 'center center';
          cardContainer.style.backgroundColor = 'transparent';
          cardContainer.style.borderRadius = '0px';
          cardContainer.style.padding = '32px 0';
          cardContainer.style.border = 'none';
          cardContainer.style.boxShadow = 'none';
        }
      }
    });
  });

  // ==========================================
  // 7. EXPORT ACTIONS
  // ==========================================
  const btnPng = document.getElementById('btnPng');
  const btnPdf = document.getElementById('btnPdf');
  const btnShare = document.getElementById('btnShare');

  if(btnPng) {
    btnPng.addEventListener('click', async () => {
      const originalTransform = cardContainer.style.transform;
      cardContainer.style.transform = 'scale(1)'; // Reset scale for high quality render
      btnPng.textContent = "Generating...";
      
      try {
        const canvas = await html2canvas(cardContainer, {
          scale: 2,
          backgroundColor: null,
          useCORS: true
        });
        
        const link = document.createElement('a');
        link.download = 'Cardify-Business-Card.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      } catch (err) {
        console.error(err);
        alert('Failed to generate PNG.');
      } finally {
        cardContainer.style.transform = originalTransform;
        btnPng.textContent = "Download PNG";
      }
    });
  }

  if(btnPdf) {
    btnPdf.addEventListener('click', async () => {
      if(typeof window.jspdf === 'undefined') return alert('Loading PDF engine...');
      
      const originalTransform = cardContainer.style.transform;
      cardContainer.style.transform = 'scale(1)';
      btnPdf.textContent = "Generating...";
      
      try {
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
          orientation: 'landscape',
          unit: 'px',
          format: [500, 312.5]
        });

        // Page 1: Front
        const canvasFront = await html2canvas(document.getElementById('cardFront'), { scale: 2, useCORS: true });
        pdf.addImage(canvasFront.toDataURL('image/jpeg', 1.0), 'JPEG', 0, 0, 500, 312.5);
        
        // Page 2: Back
        pdf.addPage();
        const canvasBack = await html2canvas(document.getElementById('cardBack'), { scale: 2, useCORS: true });
        pdf.addImage(canvasBack.toDataURL('image/jpeg', 1.0), 'JPEG', 0, 0, 500, 312.5);
        
        pdf.save('Cardify-Business-Card.pdf');
      } catch (err) {
        console.error(err);
        alert('Failed to generate PDF.');
      } finally {
        cardContainer.style.transform = originalTransform;
        btnPdf.textContent = "Download PDF";
      }
    });
  }
  if(btnShare) {
    btnShare.addEventListener('click', () => {
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Share link copied to clipboard!');
      }).catch(() => {
        alert('Share link: ' + window.location.href);
      });
    });
  }

  // ==========================================
  // 8. TEMPLATE FILTERING
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const templateCards = document.querySelectorAll('.template-card');

  if(filterBtns.length > 0 && templateCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => {
          b.className = 'filter-btn bg-surface-container hover:bg-surface-container-high px-6 py-2 rounded-full font-label-sm text-label-sm font-medium transition-all text-on-surface';
        });
        e.target.className = 'filter-btn bg-primary-container text-on-primary-container px-6 py-2 rounded-full font-label-sm text-label-sm font-bold transition-all shadow-md shadow-primary/10';

        const filter = e.target.getAttribute('data-filter');

        templateCards.forEach(card => {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = 'block';
            card.style.opacity = '0';
            setTimeout(() => { card.style.opacity = '1'; }, 10);
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

});
