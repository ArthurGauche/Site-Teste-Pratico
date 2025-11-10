const products = [
    {
      id: 1,
      name: "Toyota supra",
      price: 270000.00,
      image: "image/1994-toyota-supra-2.avif"
    },
    {
      id: 2,
      name: "Dodge charger RT",
      price: 1000000.00,
      image: "image/Dodge charger RT.avif"
    },
    {
      id: 3,
      name: "Eclipse",
      price: 100000.00,
      image: "image/Eclipse.avif"
    },
    {
      id: 4,
      name: "Mazda RX-7",
      price: 2000000.00,
      image: "image/Mazda RX-7.avif"
    },
    {
      id: 5,
      name: "Skyline R34",
      price: 6700000.00,
      image: "image/Skyline R34.avif"
    },
    {
      id: 6,
      name: "Ford GT40",
      price: 10000000.00,
      image: "image/Ford GT40.avif"
    },
    {
      id: 7,
      name: "Chevrolet Camaro Yenko",
      price: 1200000.00,
      image: "image/Chevrolet Camaro Yenko 1969.avif"
    },
    {
      id: 8,
      name: "Nissan 350z",
      price: 300000.00,
      image: "image/Nissan 350z.avif"
    },
    {
      id: 9,
      name: "Nissan Silvia S15",
      price: 890000.00,
      image: "image/Nissan Silvia S15.avif"
    },
    {
      id: 10,
      name: "Honda S2000",
      price: 3200000.00,
      image: "image/Honda S2000.avif"
    }
  ];
  
  const productsGrid = document.getElementById("products-grid");
  const cart = [];
  const cartElement = document.getElementById("cart");
  const cartItemsElement = document.getElementById("cart-items");
  const cartTotalElement = document.getElementById("cart-total");
  const openCartBtn = document.getElementById("open-cart");
  const closeCartBtn = document.getElementById("close-cart");
  
  // Renderiza os produtos
  products.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>R$ ${product.price.toFixed(2)}</p>
      <button class="card-button">Comprar</button>
    `;
    card.querySelector("button").addEventListener("click", () => addToCart(product));
    productsGrid.appendChild(card);
  });
  
  // Função para adicionar ao carrinho
  function addToCart(product) {
    cart.push(product);
    renderCart();
    cartElement.classList.add("active");
  }
  
  // Função para renderizar o carrinho
  function renderCart() {
    cartItemsElement.innerHTML = "";
    let total = 0;
    cart.forEach((item) => {
      total += item.price;
      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
        <span>${item.name}</span>
        <span>R$ ${item.price.toFixed(2)}</span>
      `;
      cartItemsElement.appendChild(div);
    });
    cartTotalElement.textContent = `Total: R$ ${total.toFixed(2)}`;
  }
  
  // Botões de abrir e fechar
  openCartBtn.addEventListener("click", () => {
    cartElement.classList.add("active");
  });
  
  closeCartBtn.addEventListener("click", () => {
    cartElement.classList.remove("active");
  });