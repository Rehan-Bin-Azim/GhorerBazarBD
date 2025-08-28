const products = [
  { id:1, title:"Organic Spirulina Powder 250 gm", price:1200, img:"https://images.unsplash.com/photo-1592928306344-225b1f8e0b9e?auto=format&fit=crop&w=600&q=60" },
  { id:2, title:"Honeyraj Mixed Flower Honey 250g", price:500, img:"https://images.unsplash.com/photo-1518976024611-7b0f91702b0f?auto=format&fit=crop&w=600&q=60" , sale:true, old:600},
  { id:3, title:"Gawa Ghee (১ কেজি)", price:1800, img:"https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=60" },
  { id:4, title:"Sundarban Honey 1kg", price:2000, img:"https://images.unsplash.com/photo-1568139587873-7fa2b7f3b1ae?auto=format&fit=crop&w=600&q=60", sale:true, old:2500 },
];

for(let i=5;i<=56;i++){
  products.push({
    id:i,
    title:`Sample Product ${i}`,
    price: Math.floor(100 + Math.random()*2000),
    img:`https://picsum.photos/seed/prod${i}/600/400`
  });
}

const grid = document.getElementById('productGrid');
const totalCount = document.getElementById('totalCount');
const cartCountEl = document.getElementById('cartCount');
let cartCount = 0;

function renderProducts(list){
  grid.innerHTML = '';
  list.forEach(p=>{
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      ${p.sale ? `<div class="badge">On Sale</div>` : ''}
      <div class="imgwrap"><img loading="lazy" src="${p.img}" alt="${escapeHtml(p.title)}"></div>
      <h3>${escapeHtml(p.title)}</h3>
      <div class="meta">
        <div class="price">Tk ${formatNumber(p.price)}</div>
        ${p.old ? `<div class="old-price">Tk ${formatNumber(p.old)}</div>` : ''}
      </div>
      <p style="color:#666;font-size:13px;margin-top:6px">Short description for ${escapeHtml(p.title)}</p>
      <button class="quick-add" data-id="${p.id}">Quick Add</button>
    `;
    grid.appendChild(card);
  });
  document.querySelectorAll('.quick-add').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      cartCount++;
      updateCartUI();
      showToast("Item added to cart");
    });
  });

  totalCount.textContent = `${list.length} items`;
}

function updateCartUI(){
  cartCountEl.textContent = cartCount;
}
function showToast(txt){
  const toast = document.getElementById('toast');
  toast.textContent = txt;
  toast.classList.add('show');
  toast.setAttribute('aria-hidden', 'false');
  clearTimeout(toast._t);
  toast._t = setTimeout(()=>{ toast.classList.remove('show'); toast.setAttribute('aria-hidden','true'); }, 1600);
}

function formatNumber(n){ return n.toLocaleString('en-BD'); }
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, m=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m])); }
renderProducts(products);

document.getElementById('siteSearch').addEventListener('input', (e)=>{
  const q = e.target.value.trim().toLowerCase();
  if(!q){ renderProducts(products); return; }
  const filtered = products.filter(p => p.title.toLowerCase().includes(q));
  renderProducts(filtered);
});

document.getElementById('menuToggle').addEventListener('click', ()=>{
  const nav = document.getElementById('navCats');
  nav.style.display = (nav.style.display === 'flex' || nav.style.display === '') ? 'none' : 'flex';
});


document.getElementById('sort').addEventListener('change', (e)=>{
  const v = e.target.value;
  const copy = [...products];
  if(v === 'price-low') copy.sort((a,b)=>a.price-b.price);
  else if(v === 'price-high') copy.sort((a,b)=>b.price-a.price);
  renderProducts(copy);
});
