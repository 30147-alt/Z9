// สคริปต์กลาง: รูปสำรองเมื่อรูปโหลดไม่ขึ้น + Lightbox ขยายรูป (เมนูและ Footer อยู่ในแต่ละไฟล์ HTML แล้ว)
document.addEventListener('error', e => {
  if (e.target.tagName === 'IMG' && !e.target.dataset.fb) {
    e.target.dataset.fb = 1;
    e.target.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#dbeafe"/><text x="50%" y="50%" fill="#1d4ed8" font-size="28" text-anchor="middle">รูปภาพตัวอย่าง</text></svg>');
  }
}, true);

const lb = document.createElement('div');
lb.className = 'fixed inset-0 z-50 hidden bg-black/85 items-center justify-center p-4';
lb.innerHTML = '<button class="absolute top-4 right-5 text-white text-4xl" aria-label="ปิด">×</button><img class="max-h-[90vh] max-w-full rounded-lg object-contain" alt="">';
document.body.appendChild(lb);
const closeLb = () => { lb.classList.add('hidden'); lb.classList.remove('flex'); };
lb.onclick = closeLb;
document.addEventListener('keydown', e => e.key === 'Escape' && closeLb());
document.querySelectorAll('img[data-zoom]').forEach(img => {
  img.classList.add('cursor-zoom-in');
  img.onclick = () => { lb.querySelector('img').src = img.src.replace('w=800','w=1600'); lb.querySelector('img').alt = img.alt; lb.classList.remove('hidden'); lb.classList.add('flex'); };
});
