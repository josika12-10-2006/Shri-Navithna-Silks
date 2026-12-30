const WHATSAPP = "916381532986";
const products = [
  {id:1,name:"Emerald Gold Silk Saree",category:"Designer Sarees",price:4500,image:"images/hero-saree.webp",colour:"Green"},
  {id:2,name:"Golden Yellow Saree",category:"Soft Silk",price:3500,image:"images/soft-silk.webp",colour:"Yellow"},
  {id:3,name:"Red & Gold Classic Saree",category:"Designer Sarees",price:5200,image:"images/product-1.jpg",colour:"Red"},
  {id:4,name:"Pink Purple Kids Wear",category:"Kids Wear",price:1800,image:"images/kids-wear.webp",colour:"Pink"},
  {id:5,name:"Elegant Cream Chudithar",category:"Chudithar",price:2200,image:"images/chudithar.webp",colour:"Cream"},
  {id:6,name:"Purple Woven Saree",category:"Designer Sarees",price:4800,image:"images/product-3.webp",colour:"Purple"},
  {id:7,name:"Traditional Red Silk",category:"Soft Silk",price:3900,image:"images/product-2.webp",colour:"Red"},
  {id:8,name:"Peach Pink Silk Saree",category:"Soft Silk",price:4200,image:"images/designer-saree.jpg",colour:"Pink"}
];
let cart = JSON.parse(localStorage.getItem("navithnaCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("navithnaWishlist") || "[]");
const grid = document.getElementById("productGrid");
const money = n => "₹" + n.toLocaleString("en-IN");
function save(){localStorage.setItem("navithnaCart",JSON.stringify(cart));localStorage.setItem("navithnaWishlist",JSON.stringify(wishlist));updateCounts();}
function updateCounts(){document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);document.getElementById("wishCount").textContent=wishlist.length;}
function renderProducts(){
  let list=[...products], q=document.getElementById("searchInput").value.toLowerCase(), cat=document.getElementById("categoryFilter").value, sort=document.getElementById("sortFilter").value;
  list=list.filter(p=>(cat==="all"||p.category===cat)&&(p.name.toLowerCase().includes(q)||p.colour.toLowerCase().includes(q)||p.category.toLowerCase().includes(q)));
  if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
  grid.innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><button class="heart-btn" onclick="toggleWish(${p.id})" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button></div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><div class="product-price">${money(p.price)} <small>(sample price)</small></div><div class="product-actions"><button class="small-btn" onclick="addCart(${p.id})">Add to bag</button><button class="small-btn secondary" onclick="askProduct(${p.id})">Enquire</button></div></div></article>`).join(""):`<p>No matching products found. Try another search.</p>`;
}
function filterProducts(){renderProducts();}
function addCart(id){let item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});save();toast("Added to your bag");}
function toggleWish(id){wishlist.includes(id)?wishlist=wishlist.filter(x=>x!==id):wishlist.push(id);save();renderProducts();toast("Wishlist updated");}
function openModalContent(title,html){document.getElementById("modalBody").innerHTML=`<h2 id="modalTitle">${title}</h2>${html}`;document.getElementById("modalBackdrop").classList.add("show");document.getElementById("modalBackdrop").setAttribute("aria-hidden","false");}
function closeModal(){document.getElementById("modalBackdrop").classList.remove("show");document.getElementById("modalBackdrop").setAttribute("aria-hidden","true");}
function showCart(){let content=cart.length?cart.map(x=>{let p=products.find(p=>p.id===x.id);return `<div class="modal-product"><img src="${p.image}" alt=""><div><b>${p.name}</b><small>${money(p.price)} × ${x.qty}</small></div><button onclick="removeCart(${p.id})">Remove</button></div>`}).join(""):`<p>Your bag is empty.</p>`;let total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);openModalContent("Your shopping bag",content+(cart.length?`<p><b>Sample total: ${money(total)}</b></p><p>Prices and availability must be confirmed by the store.</p><button class="btn btn-gold" onclick="checkoutWhatsApp()">Order via WhatsApp</button>`:""));}
function removeCart(id){cart=cart.filter(x=>x.id!==id);save();showCart();}
function showWishlist(){let items=wishlist.map(id=>products.find(p=>p.id===id));openModalContent("Your wishlist",items.length?items.map(p=>`<div class="modal-product"><img src="${p.image}" alt=""><div><b>${p.name}</b><small>${money(p.price)} · sample price</small></div><button onclick="toggleWish(${p.id});showWishlist()">Remove</button></div>`).join(""):"<p>No saved items yet. Tap the heart on a product to save it.</p>");}
function checkoutWhatsApp(){let lines=cart.map(x=>{let p=products.find(p=>p.id===x.id);return `${p.name} x ${x.qty}`}).join("%0A");window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello Shri Navithna Silks, I would like to enquire/order these items:\n"+cart.map(x=>products.find(p=>p.id===x.id).name+" x "+x.qty).join("\n")+"\nPlease confirm current price and availability.")}`,"_blank");}
function askProduct(id){let p=products.find(x=>x.id===id);window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello, I would like to enquire about "+p.name+". Please confirm price and availability.")}`,"_blank");}
function toast(msg){let el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200);}
function openFeature(key){
 const content={
 drapeModal:`<p>Virtual drape technology is not connected in this demo. Contact the store to ask about a try-on preview.</p><a class="btn btn-gold" target="_blank" href="https://wa.me/${WHATSAPP}?text=I%20would%20like%20to%20ask%20about%20virtual%20drape%20preview.">Enquire on WhatsApp</a>`,
 videoModal:`<p>Product videos can be added when the store provides them. Ask for a 360° or drape video of a selected design.</p><a class="btn btn-gold" target="_blank" href="https://wa.me/${WHATSAPP}?text=Please%20share%20available%20saree%20videos.">Request a video</a>`,
 zariModal:`<p>Ask for close-up images of the border, pallu and weave. Product-specific zari details should be confirmed by the store.</p><a class="btn btn-gold" target="_blank" href="https://wa.me/${WHATSAPP}?text=Please%20share%20close-up%20border%20and%20pallu%20photos.">Request close-ups</a>`,
 matcherModal:`<label>Choose saree colour</label><select id="matchColour"><option>Green</option><option>Red</option><option>Yellow</option><option>Pink</option><option>Purple</option><option>Blue</option></select><button class="btn btn-gold" onclick="matchStyle()">Suggest styling</button><div id="matchResult"></div>`,
 finderModal:`<label>Occasion</label><select id="findOccasion"><option>Wedding</option><option>Reception</option><option>Festival</option><option>Daily wear</option></select><label>Budget</label><select id="findBudget"><option>Below ₹3,000</option><option>₹3,000–₹5,000</option><option>Above ₹5,000</option></select><label>Preferred colour</label><select id="findColour"><option>Any colour</option><option>Red</option><option>Green</option><option>Yellow</option><option>Pink</option><option>Purple</option></select><button class="btn btn-gold" onclick="findSaree()">Find suggestions</button><div id="finderResult"></div>`,
 photoModal:`<p>Photo matching by AI is not connected in this demo. You can attach your reference image in WhatsApp and ask the store for similar designs.</p><a class="btn btn-gold" target="_blank" href="https://wa.me/${WHATSAPP}?text=I%20would%20like%20to%20share%20a%20reference%20photo%20and%20ask%20for%20similar%20designs.">Continue on WhatsApp</a>`,
 weddingModal:`<label>Occasion</label><select id="wedOccasion"><option>Muhurtham</option><option>Reception</option><option>Nalangu</option><option>Engagement</option></select><label>Preferred colour</label><input id="wedColour" placeholder="e.g. maroon and gold"><label>Budget</label><input id="wedBudget" placeholder="Your approximate budget"><button class="btn btn-gold" onclick="sendWedding()">Send planner enquiry</button>`,
 votingModal:`<p>Enter your shortlisted designs. WhatsApp will open with a shareable message for your family group.</p><textarea id="voteItems" placeholder="Green silk, red bridal, pink soft silk"></textarea><button class="btn btn-gold" onclick="shareShortlist()">Share shortlist</button>`,
 passportModal:`<p>A saree passport can include verified fabric, zari type, weave origin, weight and wash-care information. These details are not yet available for the demo products; please ask the store to confirm them.</p><a class="btn btn-gold" target="_blank" href="https://wa.me/${WHATSAPP}?text=Please%20share%20fabric%2C%20zari%20and%20wash-care%20details%20for%20your%20sarees.">Ask for details</a>`,
 customModal:`<label>Preferred colour</label><input id="customColour" placeholder="Colour"><label>Border preference</label><input id="customBorder" placeholder="Border style"><label>Other requirements</label><textarea id="customNotes" placeholder="Tell us what you have in mind"></textarea><button class="btn btn-gold" onclick="sendCustom()">Send enquiry</button>`
 };
 openModalContent(({drapeModal:"Virtual drape enquiry",videoModal:"360° & drape videos",zariModal:"Zari & weave details",matcherModal:"Blouse & jewellery ideas",finderModal:"Find your saree",photoModal:"Photo search enquiry",weddingModal:"Wedding collection planner",votingModal:"Family shortlist",passportModal:"Saree passport",customModal:"Custom weave enquiry"})[key],content[key]);
}
function matchStyle(){let c=document.getElementById("matchColour").value;let ideas={Green:"Try antique-gold or beige blouse tones with temple jewellery.",Red:"Try gold, maroon or deep green blouse tones with traditional gold jewellery.",Yellow:"Try maroon, green or contrast gold blouse tones with warm gold jewellery.",Pink:"Try silver, rose-gold or wine blouse tones with delicate jewellery.",Purple:"Try silver, lavender or gold blouse tones with elegant statement earrings.",Blue:"Try silver, navy or contrast gold blouse tones with silver or kundan jewellery."};document.getElementById("matchResult").innerHTML=`<p>${ideas[c]}</p>`;}
function findSaree(){let colour=document.getElementById("findColour").value,budget=document.getElementById("findBudget").value;let max=budget==="Below ₹3,000"?3000:budget==="₹3,000–₹5,000"?5000:999999;let matches=products.filter(p=>p.price<=max&&(colour==="Any colour"||p.colour===colour));document.getElementById("finderResult").innerHTML=matches.length?`<p>Possible catalogue matches:</p>${matches.slice(0,4).map(p=>`<p><b>${p.name}</b> — ${money(p.price)} (sample price)</p>`).join("")}`:"<p>No exact sample match. Contact the store for more options.</p>";}
function sendWedding(){let msg=`Wedding collection enquiry%0AOccasion: ${document.getElementById("wedOccasion").value}%0AColour: ${document.getElementById("wedColour").value}%0ABudget: ${document.getElementById("wedBudget").value}`;window.open(`https://wa.me/${WHATSAPP}?text=${msg}`,"_blank");}
function shareShortlist(){let val=document.getElementById("voteItems").value.trim();if(!val){toast("Please enter your shortlist first");return;}window.open(`https://wa.me/?text=${encodeURIComponent("Please help me choose from these Shri Navithna Silks designs:\n"+val+"\nReply with your favourite!")}`,"_blank");}
function sendCustom(){let msg=`Custom weave enquiry\nColour: ${document.getElementById("customColour").value}\nBorder: ${document.getElementById("customBorder").value}\nRequirements: ${document.getElementById("customNotes").value}`;window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,"_blank");}
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("categoryFilter").addEventListener("change",renderProducts);
document.getElementById("sortFilter").addEventListener("change",renderProducts);
document.getElementById("cartOpen").addEventListener("click",showCart);
document.getElementById("wishlistOpen").addEventListener("click",showWishlist);
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.querySelectorAll("[data-modal]").forEach(b=>b.addEventListener("click",()=>openFeature(b.dataset.modal)));
document.querySelectorAll(".collection-tile").forEach(a=>a.addEventListener("click",()=>{document.getElementById("categoryFilter").value=a.dataset.category;renderProducts();}));
document.getElementById("modalClose").addEventListener("click",closeModal);
document.getElementById("modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
renderProducts();updateCounts();
