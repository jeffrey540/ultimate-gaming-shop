// PAGE SWITCH
const links=document.querySelectorAll("nav a");
const sections=document.querySelectorAll("section");
links.forEach(link=>{
  link.addEventListener("click",()=>{
    links.forEach(a=>a.classList.remove("active"));
    link.classList.add("active");
    sections.forEach(sec=>sec.classList.remove("active"));
    document.getElementById(link.getAttribute("data-page")).classList.add("active");
  });
});

// CART
let cartItems=[];
const cart=document.getElementById('cart');
const cartItemsContainer=document.getElementById('cart-items');
const totalDisplay=document.getElementById('total');
document.getElementById("cart-toggle").onclick=()=>cart.classList.toggle("show");

function renderCart(){
  cartItemsContainer.innerHTML="";
  let total=0;
  cartItems.forEach((item,i)=>{
    total+=item.price;
    const row=document.createElement("div");
    row.innerHTML=`${item.name} - $${item.price} <button onclick="removeItem(${i})">X</button>`;
    cartItemsContainer.appendChild(row);
  });
  totalDisplay.innerText=`Total: $${total.toFixed(2)}`;
}
function removeItem(i){ cartItems.splice(i,1); renderCart(); }

// CHECKOUT
document.getElementById("checkout").onclick=()=>{
  if(cartItems.length===0){alert("Cart is empty"); return;}
  cart.classList.remove("show");
  document.getElementById("checkout-form").style.display="block";
  document.getElementById("order_details_input").value = cartItems.map(i=>`${i.name} - $${i.price}`).join("\n");
  document.getElementById("total_input").value = cartItems.reduce((sum,i)=>sum+i.price,0).toFixed(2);
};
document.getElementById("cancel-checkout").onclick=()=>document.getElementById("checkout-form").style.display="none";

// CONTACT
document.getElementById("open-contact-form").onclick=()=>document.getElementById("contact-form-container").style.display="block";
document.getElementById("cancel-contact").onclick=()=>document.getElementById("contact-form-container").style.display="none";

// PRODUCTS ARRAY
const products=[ 
  {
    name:"ROG Strix Scar 17 (2023)",
    price:1500,
    category:"pc",
    img:"https://dlcdnwebimgs.asus.com/gain/BCAD66DB-F343-4722-AEDF-E8B3E2326362/w1000/h732",
    specs:`<strong>OS:</strong> Windows 11 Home<br>
    <strong>CPU:</strong> AMD Ryzen 9 7945HX (16c/32t, up to 5.4 GHz)<br>
    <strong>GPU:</strong> NVIDIA RTX 4080 Laptop GPU 12GB<br>
    <strong>RAM:</strong> 16GB DDR5-4800<br>
    <strong>Storage:</strong> 2TB PCIe 4.0 NVMe SSD<br>
    <strong>Display:</strong> 17.3” QHD 240Hz 3ms, G-Sync<br>
    <strong>Ports:</strong> USB-A x2, USB-C x2, HDMI 2.1, LAN, Audio Jack<br>
    <strong>Wireless:</strong> Wi-Fi 6E, Bluetooth 5.3<br>
    <strong>Battery:</strong> 90Wh, <strong>Weight:</strong> 3kg<br>
    <strong>Features:</strong> High-performance laptop for gaming and content creation.`
  },
  {
    name:"MSI Cyborg",
    price:1600,
    category:"pc",
    img:"https://m.media-amazon.com/images/I/61lJ124EI-L._AC_.jpg",
    specs:`<strong>CPU:</strong> Intel Core i7<br>
    <strong>GPU:</strong> NVIDIA RTX 3070<br>
    <strong>RAM:</strong> 16GB DDR4<br>
    <strong>Storage:</strong> 512GB NVMe SSD<br>
    <strong>Display:</strong> 15.6" FHD 144Hz<br>
    <strong>Keyboard:</strong> RGB Backlit<br>
    <strong>Cooling:</strong> MSI CoolerBoost<br>
    <strong>Features:</strong> Portable high-end gaming laptop for gamers.`
  },
  {
    name:"Acer Predator Helios 17",
    price:2000,
    category:"pc",
    img:"https://tse2.mm.bing.net/th/id/OIP.rO7m-tDelk6OOZuID-X9MQHaFF",
    specs:`<strong>CPU:</strong> Intel Core i9<br>
    <strong>GPU:</strong> NVIDIA RTX 3080 Laptop GPU<br>
    <strong>RAM:</strong> 32GB DDR4<br>
    <strong>Storage:</strong> 1TB SSD<br>
    <strong>Display:</strong> 17.3" 165Hz IPS<br>
    <strong>Cooling:</strong> Dual-fan with PredatorSense<br>
    <strong>Features:</strong> Extreme gaming performance with large display.`
  },
  {
    name:"Alienware m15",
    price:1200,
    category:"pc",
    img:"https://content.propertyroom.com/listings/sellers/seller888888994/images/origimgs/888888994_2292023182311752.jpg",
    specs:`<strong>CPU:</strong> Intel Core i7<br>
    <strong>GPU:</strong> NVIDIA RTX 3060<br>
    <strong>RAM:</strong> 16GB DDR4<br>
    <strong>Storage:</strong> 512GB SSD<br>
    <strong>Display:</strong> 15.6" 144Hz<br>
    <strong>Design:</strong> Alienware Premium Build<br>
    <strong>Features:</strong> Sleek design and solid gaming performance.`
  },
  {
    name:"HP Omen 16",
    price:1320,
    category:"pc",
    img:"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/5911/5911900_rd.jpg",
    specs:`<strong>CPU:</strong> Intel Core i7<br>
    <strong>GPU:</strong> NVIDIA RTX 3070<br>
    <strong>RAM:</strong> 16GB DDR4<br>
    <strong>Storage:</strong> 1TB SSD<br>
    <strong>Display:</strong> 16.1” 144Hz IPS<br>
    <strong>Keyboard:</strong> RGB Backlit<br>
    <strong>Features:</strong> Gaming laptop optimized for smooth gameplay.`
  },
  // ADDING CONSOLES
  {
    name:"PlayStation 5",
    price:1000,
    category:"console",
    img:"https://tse1.mm.bing.net/th/id/OIP.XMnQLtDJ0ZFYqEgM3jaagAHaGv",
    specs:`<strong>CPU:</strong> 8-core AMD Zen 2<br>
    <strong>GPU:</strong> RDNA 2 Custom Graphics<br>
    <strong>Storage:</strong> 825GB NVMe SSD<br>
    <strong>Resolution:</strong> Up to 4K 120FPS<br>
    <strong>Features:</strong> Ray Tracing, 3D Audio, Ultra-fast SSD for gaming.`
  },
  {
    name:"Xbox Series X",
    price:1015,
    category:"console",
    img:"https://getwired.co.ke/wp-content/uploads/2021/02/Xbox-Series-X-2.jpg",
    specs:`<strong>CPU:</strong> 8-core AMD Zen 2<br>
    <strong>GPU:</strong> RDNA 2 12 TFLOPS<br>
    <strong>Storage:</strong> 1TB NVMe SSD<br>
    <strong>Features:</strong> Quick Resume, Dolby Atmos, High-end gaming console.`
  },
  {
    name:"Nintendo Switch",
    price:900,
    category:"console",
    img:"https://tse4.mm.bing.net/th/id/OIP.2gkl_v2n9or6Tb0Liv_MNQHaD-",
    specs:`<strong>CPU:</strong> NVIDIA Tegra Custom<br>
    <strong>Storage:</strong> 32GB Internal<br>
    <strong>Battery:</strong> Up to 9 hours<br>
    <strong>Display:</strong> 6.2" Touchscreen<br>
    <strong>Features:</strong> Hybrid handheld/docked gaming console.`
  },
  {
    name:"Sony PSP Go",
    price:200,
    category:"console",
    img:"https://tse4.mm.bing.net/th/id/OIP.g2J72uzWag_Tw_-4XIR09wHaF9",
    specs:`<strong>CPU:</strong> MIPS R4000<br>
    <strong>Storage:</strong> 16GB Internal<br>
    <strong>Screen:</strong> 3.8-inch LCD<br>
    <strong>Connectivity:</strong> Wi-Fi<br>
    <strong>Features:</strong> Portable handheld console for classic gaming.`
  },
  {
    name:"Retro Handheld",
    price:123,
    category:"console",
    img:"https://pemmzchannel.com/wp-content/uploads/2024/05/4-6.jpg",
    specs:`<strong>CPU:</strong> ARM Cortex<br>
    <strong>Storage:</strong> 8GB Internal<br>
    <strong>Screen:</strong> 3–5 inch LCD<br>
    <strong>Preloaded:</strong> Classic retro games<br>
    <strong>Features:</strong> Lightweight portable gaming console.`
  },
  // ACCESSORIES
  {
    name:"Redragon Predator M612",
    price:200,
    category:"accessory",
    img:"https://images.openai.com/thumbnails/url/hqq_XHicDcntDkJQGADgK0KlhbbWyBAdCY3503ycHIZzOG-Lu-p2upt6_j7fDwFgfC9JeCinhQGuBCiGtVhzyKEpxZL2EieUsWaoj-Phf3vdrzS7DFcGtaHrH4GhJaCM_MwtlGRMNnERUWdGShtftcXNt3E8I7_VnV3o3DToMltHFyOR84nI7gmPwSxgRi3UBdlt81AV1_QiHKZmrKpu1nhBKNP75plORDiRl_H-AXXXPYc",
    specs:`<strong>Type:</strong> Gaming Mouse<br>
    <strong>DPI:</strong> Up to 16000<br>
    <strong>Buttons:</strong> 6 Programmable<br>
    <strong>Lighting:</strong> RGB<br>
    <strong>Connection:</strong> Wired USB<br>
    <strong>Features:</strong> High-performance gaming mouse.`
  },
  {
    name:"Royal Kludge RK61",
    price:310,
    category:"accessory",
    img:"https://images.openai.com/thumbnails/url/f7vgVHicDclZDkNQFADQFSGqmkvSNIQKWoKq4Ud4xhqe4TXYVPfT3bTn93w_NSHjIjJMMaB5H0mRUyQbWLpaSEoaRCPcM0uNx7EZqst0_p8oWbmgIdckTslD_W7rLbDAl4BydsgAOF6hIvBCxMp9lu9Ga6jTFu4-exK81VobbQEDzw9sbsehe3J3kDk9wy-7yzuzu12ddH5YMWc7JtZLqVUULZYDtzxEbpKo8APfuzzW",
    specs:`<strong>Type:</strong> Mechanical Keyboard<br>
    <strong>Keys:</strong> 61 Compact Layout<br>
    <strong>Lighting:</strong> RGB<br>
    <strong>Connection:</strong> USB + Bluetooth<br>
    <strong>Switches:</strong> Hot-swappable<br>
    <strong>Features:</strong> Compact gaming keyboard with wireless option.`
  },
  {
    name: "Razer BlackShark V2 X",
    price: 128,
    category: "accessory",
    img: "https://images.openai.com/thumbnails/url/RcM5Y3icDcltDoIgAADQE5mNmcu21kwzV-EKrcQ_ztDQTMAkvw7VfbpNvb_v-8mlFM1CVTNGXoOQWarIGwMT2shEFmRCeKU2OReiYHRVL_-3ML3U2BLUp6OzNupkf53Xp50OTZ5P5QljNtAKVXGU3bcdEJHhxXdHQAuHB7vfa2Pi6CN4l9Mjn6EWBrC8cBcHRHdJpviRT30rPm9chC7tw9KCZwcosBUYtqWnFTX7AUXiPhU",
    specs: `<strong>Type:</strong> Gaming Headset<br>
            <strong>Connection:</strong> 3.5mm Wired<br>
            <strong>Features:</strong> Lightweight, Comfortable, Clear Audio`
  },
  {
    name: "ONIKUMA G6 RGB Desk Mat",
    price: 120,
    category: "accessory",
    img: "https://images.openai.com/thumbnails/url/9RIzpXicDclJDoIwFADQEylRShQSYxhUKgqKjG6MtoQhWKr9EeqxvI230bd9308FwIWhKAUjT8mhoCO4MXVcCrhCTcakuyui6jivWbl8LP5nmD7VN-TUT8BsD3xQr3XMjp6JAqtLBgmvlmY7TUqsBysnxIlEXm2FNCJ9oEuK0NrO9WmDtk3hR2qIsBU8-3w1P5XpxWGoR2lh2qo2s8RN7MOLa2uZaBJ_NsSA8dlt3_IHFu8-vw",
    specs: `<strong>Type:</strong> RGB Desk Mat<br>
            <strong>Size:</strong> Large 800x300mm<br>
            <strong>Features:</strong> Smooth surface, Anti-slip base, RGB Lighting`
  },
  {
    name: "Dobe Universal PS5 / Xbox Dock",
    price: 700,
    category: "accessory",
    img: "https://images.openai.com/static-rsc-1/ydXtVA9Kw3Lt9nxvbtXcGv3Ih8DTwf3yH7xjdFvYX2_0C-RCpsUpSjIbeZlo7oDDbwhxq9LxOjhvuryTid3hSXoSfxPeTR0mAnBF8nPW3sAWrLyEWn3Js6VKHvOe7vgeuOqN2GvmeKsRLApThTUkKXjEd6hBJXbh8CsolIuNUKPBP0yic5dPIwFlRdZQJ6swQ7PiuNEe-m31ioaTY45Akj54iejneibbxgPscHvNAQ3Z4KwJc1B5RGZeIgNYxcitWz_CF2OW2juUtz3LfGYxIw",
    specs: `<strong>Type:</strong> Universal Dock<br>
            <strong>Compatibility:</strong> PS5, Xbox Series X/S<br>
            <strong>Features:</strong> Charging dock for controllers, LED indicator`
  }
];

// RENDER PRODUCTS
const productContainer=document.getElementById("product-container");
function renderProducts(category){
  productContainer.innerHTML="";
  products.filter(p=>p.category===category).forEach(p=>{
    const card=document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML=`<img src="${p.img}"><h4>${p.name}</h4><p>$${p.price}</p><button class="buy-btn">Buy</button>`;
    productContainer.appendChild(card);

    card.querySelector('img, h4').addEventListener('click',()=>{
      const modal=document.getElementById("product-modal");
      document.getElementById("modal-img").src=p.img;
      document.getElementById("modal-name").innerHTML=p.name;
      document.getElementById("modal-price").innerHTML="$"+p.price;
      document.getElementById("modal-specs").innerHTML=p.specs;
      modal.style.display="block";
      document.getElementById("modal-add-cart").onclick=()=>{
        cartItems.push({name:p.name, price:p.price});
        renderCart();
        modal.style.display="none";
      };
    });

    card.querySelector(".buy-btn").addEventListener('click',()=>{
      cartItems.push({name:p.name, price:p.price});
      renderCart();
    });
  });
}

// CATEGORY BUTTONS
document.querySelectorAll(".category-tabs button").forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll(".category-tabs button").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.getAttribute("data-category"));
  });
});

// INIT
renderProducts("pc");
document.getElementById("modal-close").onclick=()=>document.getElementById("product-modal").style.display="none";
