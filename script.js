// دالة تغيير الصورة الرئيسية عند النقر على الصور المصغرة
function changeImage(mainImageId, thumbnailElement) {
  const mainImg = document.getElementById(mainImageId);
  if (mainImg) {
    mainImg.src = thumbnailElement.src;
    
    // تحديث الإطار النشط على الصورة المصغرة
    const parent = thumbnailElement.parentElement;
    const thumbs = parent.querySelectorAll('img');
    thumbs.forEach(img => img.classList.remove('active'));
    thumbnailElement.classList.add('active');
  }
}

// التحكم في قائمة الهاتف المحمول (فتح وإغلاق)
const mobileBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

if (mobileBtn && mainNav) {
  mobileBtn.addEventListener('click', () => {
    mainNav.classList.toggle('active');
    const icon = mobileBtn.querySelector('i');
    if (mainNav.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-xmark');
    } else {
      icon.classList.remove('fa-xmark');
      icon.classList.add('fa-bars');
    }
  });

  // إغلاق القائمة تلقائياً عند الضغط على أي قسم داخلها
  document.querySelectorAll('#mainNav a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('active');
      const icon = mobileBtn.querySelector('i');
      if (icon) {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });
  });
}