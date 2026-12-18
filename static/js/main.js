document.addEventListener('DOMContentLoaded', () => {
  // 1. Kategoriyalar bo'yicha filtrlash
  const catBtns = document.querySelectorAll('.cat-btn');
  const foodCards = document.querySelectorAll('.food-card');

  catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      catBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const selectedCat = btn.dataset.category;

      foodCards.forEach(card => {
        if (selectedCat === 'all' || card.dataset.category === selectedCat) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 2. Savatcha (Cart) boshqaruvi
  let cart = [];
  const cartBtn = document.getElementById('cartBtn');
  const cartModal = document.getElementById('cartModal');
  const closeCart = document.getElementById('closeCart');
  const cartCount = document.getElementById('cartCount');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartTotalPrice = document.getElementById('cartTotalPrice');
  const orderForm = document.getElementById('orderForm');

  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const name = e.target.dataset.name;
      const price = Number(e.target.dataset.price);

      const existing = cart.find(item => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }
      updateCartUI();
    });
  });

  function updateCartUI() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);

    if (cart.length === 0) {
      cartItemsList.innerHTML = `<p class="empty-cart">Savatchangiz bo'sh</p>`;
      cartTotalPrice.textContent = `0 so'm`;
      return;
    }

    cartItemsList.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
      total += item.price * item.qty;
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <span>${item.name} (x${item.qty})</span>
        <strong>${(item.price * item.qty).toLocaleString()} so'm</strong>
      `;
      cartItemsList.appendChild(div);
    });

    cartTotalPrice.textContent = `${total.toLocaleString()} so'm`;
  }

  cartBtn.addEventListener('click', () => cartModal.classList.add('open'));
  closeCart.addEventListener('click', () => cartModal.classList.remove('open'));
orderForm.addEventListener('submit', (e) => {
  if (cart.length === 0) {
    e.preventDefault();
    alert("Savatchangiz bo'sh!");
    return;
  }

  // Mahsulot nomlarini matn ko'rinishiga keltirish (masalan: "Burger x2, Cola x1")
  const orderSummary = cart.map(item => `${item.name} (x${item.qty})`).join(', ');
  
  // Jami summani hisoblash
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  // Yashirin inputlarga qiymatlarni berish
  document.getElementById('orderItemsInput').value = orderSummary;
  document.getElementById('orderTotalPriceInput').value = totalPrice;

  // Shundan keyin forma Django backendga ma'lumotlarni yuboradi
});
   // 4. Sharh qoldirish va Yulduzchalar
  const reviewForm = document.getElementById('reviewForm');
  const reviewsGrid = document.getElementById('reviewsGrid');
  const stars = document.querySelectorAll('#starRating .star');
  const ratingInput = document.getElementById('reviewRating');

  function updateStars(value, className) {
    stars.forEach(star => {
      if (Number(star.dataset.value) <= value) {
        star.classList.add(className);
      } else {
        star.classList.remove(className);
      }
    });
  }

  stars.forEach(star => {
    star.addEventListener('mouseover', () => {
      updateStars(Number(star.dataset.value), 'hovered');
    });

    star.addEventListener('mouseout', () => {
      stars.forEach(s => s.classList.remove('hovered'));
    });

    star.addEventListener('click', () => {
      const val = Number(star.dataset.value);
      ratingInput.value = val;
      updateStars(val, 'active');
    });
  });

  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const rating = Number(ratingInput.value);

      // Agar foydalanuvchi yulduzcha belgilamagan bo'lsa ogohlantiradi
      if (rating === 0) {
        alert("Iltimos, yulduzchalarni bosib baho bering!");
        return;
      }

      const name = document.getElementById('reviewerName').value;
      const text = document.getElementById('reviewText').value;
      const starsVisual = '★'.repeat(rating) + '☆'.repeat(5 - rating);

      const card = document.createElement('div');
      card.className = 'review-card';
      card.innerHTML = `
        <div class="review-header">
          <strong>${name}</strong>
          <span class="review-rating">${starsVisual} ${rating}.0</span>
        </div>
        <p>"${text}"</p>
      `;

      reviewsGrid.prepend(card);
      reviewForm.reset();
      
      // Yuborgandan keyin yulduzchalarni yana kulrang (0) holatiga qaytarish
      ratingInput.value = 0;
      updateStars(0, 'active');
      
      alert("Sharhingiz qo'shildi!");
    });
  }
}); // <--- Mana shu qavs yetishmayotgan edi, endi qizil xato yo'qoladi
