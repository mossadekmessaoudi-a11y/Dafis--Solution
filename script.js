// وظيفة التصفية حسب نوع الكاميرا (داخلية / خارجية)
function filterProducts(category) {
  const cards = document.querySelectorAll(".card");
  const buttons = document.querySelectorAll(".filter-btn");

  // تغيير شكل الزر النشط
  buttons.forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");

  // إظهار وإخفاء البطاقات حسب الصنف
  cards.forEach((card) => {
    if (category === "all" || card.classList.contains(category)) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}

// وظيفة الاتصال أو فتح الواتساب
function contactSeller(productName) {
  const phone = "213553142503"; // الرقم بصيغة دولية للواتساب
  const message = encodeURIComponent(
    `السلام عليكم، أنا مهتم بشراء: ${productName}`,
  );

  // التوجيه إلى واتساب تلقائياً، وإذا تعذر يقوم بالاتصال الهاتفي
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  if (isMobile) {
    window.location.href = `tel:0553142503`;
  } else {
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
  }
}
