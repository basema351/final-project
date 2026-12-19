console.log("Glow beauty JS connected");

const products =[
{ name: "غسول للبشرة الحساسة", category: "skin", img: "images/sensitive-skin-wash.jpeg"},
{ name: "غسول يومي", category: "skin", img: "images/daily-wash.jpeg"},
{ name: "كريم تفتيح البقع الداكنة", category: "skin", img: "images/dark-spots-cream.jpeg"},

{ name: "كريم تفتيح تصبغات الجسم", category: "body", img: "images/body-brightening-cream.jpeg"},
{ name: "غسول المناطق الحساسة", category: "body", img: "images/intimate-wash.jpeg"},
{ name: "غسول اليوسيرين للمناطق الحساسة", category: "body", img: "images/eucerin-intimate-wash.jpeg"},
{ name: "غسول الفم بنكهة الخوخ", category: "body", img: "images/mouthwash-peach.jpeg"},
{ name: "غسول الفم بنكهة الفانيلا", category: "body", img: "images/mouthwash-vanilla.jpeg"},
{ name: "غسول الفم بنكهة النعناع", category: "body", img: "images/mouthwash-mint.jpeg"},
{ name: "معجون اسنان", category: "body", img: "images/toothpaste.jpeg"},

{ name: "صبغة أش بني", category: "hair", img: "images/ash-brown.jpeg"},
{ name: "صبغة احمر كرزي", category: "hair", img: "images/cherry-red.jpeg"},
{ name: "صبغة شوكولاتة داكنة", category: "hair", img: "images/dark-chocolate.jpeg"},
{ name: "صبغة بني حليب الشاي", category: "hair", img: "images/milk-tea-brown.jpeg"},
{ name: "صبغة اسود طبيعي", category: "hair", img: "images/natural-black.jpeg"},
{ name: "صبغة بني طبيعي", category: "hair", img: "images/natural-brown.jpeg"},
{ name: "صبغة بني محمر", category: "hair", img: "images/reddish-brown.jpeg"},
{ name: "صبغة اشقر ناعم", category: "hair", img: "images/soft-blonde.jpeg"},
{ name: "زيت الشعر", category: "hair", img: "images/hair-oil.jpeg"},
{ name: "صابونة شعر عشبية", category: "hair", img: "images/hair-soap.jpeg"},
{ name: "مقشر فروة الراس الخزامى", category: "hair", img: "images/sclap-scrub-lavender.jpeg"},
{ name: "مقشر فروة الراس بالشاي الاخضر", category: "hair", img: "images/sclap-scrub-green-tea.jpeg"},
];

document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("products-grid");
    const buttons = document.querySelectorAll(".cat-btn");

    if (!grid) return;
    
    function renderProducts(category = "all"){
        const filtered =
        category === "all"
        ? products
        :products.filter((item) => item.category === category);
        
        grid.innerHTML = filtered
        .map(
            (product) => `
                <articale class="product-card">
                    <img
                    src="${product.img}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="if (!this.dataset.triedJpg) { this.dataset.triedJpg = '1'; this.src.replace(/\\.jpeg$/i, '.jpg');}"
                    ></img>
                    <h3>${products.name}</h3>
                </articale>
             `
        )
        .join("");
    }
    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            buttons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            renderProducts(btn.dataset.category || "all");
        
     });
  });
  renderProducts("all");
});
