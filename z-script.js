console.log("Glow beauty JS connected");

const products =[
{ name: "غسول للبشرة الحساسة", category: "skin", img: "images/sensitive-skin-wash.jpeg"},
{ name: "غسول يومي", category: "skin", img: "images/daily-wash.jpeg"},
{ name: "كريم تفتيح البقع الداكنة", category: "skin", img: "images/dark-spots-cream.jpeg"},
{ name: "تونر حمض الجليكوليك", category: "skin", img: "images/glycolic-acid-toner.jpeg"},
{ name: "كريم مكسا سيكاريبير باليوريا و النياسيناميد", category: "skin", img: "images/mixa-cica-repair.jpeg"},
{ name: "قناع الطين الابيض بالنيلة الزرقاء", category: "skin", img: "images/nila-zarka-mask.jpeg"},
{ name: "كريم أكريتين", category: "skin", img: "images/acretin-cream.jpeg"},
{ name: "المرطب اليومي", category: "skin", img: "images/anua-barrier-daily-moisturizer.jpeg"},
{ name: "كريم جل مائي", category: "skin", img: "images/anua-barrier-water-gel-cream.jpeg"},
{ name: "غسول عميق للمسام", category: "skin", img: "images/anua-heartleaf-bha-cleanser.jpeg"},
{ name: "غسول الهيالورونيك", category: "skin", img: "images/anua-hyaluronic-cleanser.jpeg"},
{ name: "غسول الارز", category: "skin", img: "images/arencia-rice-cleanser.jpeg"},
{ name: "غسول الورد البري", category: "skin", img: "images/arencia-rosehip-cleanser.jpeg"},
{ name: "ماسك فيتامين سي", category: "skin", img: "images/arencia-vitamin-c-mask.jpeg"},
{ name: "ثنائي جلاس سكين", category: "skin", img: "images/axis-y-glass-skin-duo.jpeg"},
{ name: "واقي شمس فيزيائي", category: "skin", img: "images/axis-y-physical-sunscreen.jpeg"},
{ name: "ماء ميسيلار سينسيبيو", category: "skin", img: "images/bioderma-sensibio-micellar-water.jpeg"},
{ name: "واقي شمس أكوا فريش", category: "skin", img: "images/boj-aqua-fresh-sunscreen.jpeg"},
{ name: "واقي شمس ريليف بالبروبيوتيك", category: "skin", img: "images/boj-relife-sun-probiotics.jpeg"},
{ name: "معزز ريتينال شوت", category: "skin", img: "images/celimax-retinal-shot-booster.jpeg"},
{ name: "واقي شمس تون أب", category: "skin", img: "images/christian-dean-tone-up-sunscreen.jpeg"},
{ namr: "غسول 345", category: "skin", img: "images/dr-althea-345-cleanser.jpeg"},
{ name: "كريم 345", category: "skin", img: "images/dr-althea-345-cream.jpeg"},
{ name: "رذاذ كريم 345", category: "skin", img: "images/dr-althea-345-cream-mist.jpeg"},
{ name: "رذاذ 345", category: "skin", img: "images/dr-althea-345-mist.jpeg"},
{ name: "كريم العين بالكالسيوم", category: "skin", img: "images/dr-melaxin-calcium-eye-cream.jpeg"},
{ name: "إبي", category: "skin", img: "images/epii-double-up-cream.jpeg"},
{ name: "كريم دبل أب", category: "skin",img: "images/epii-double-double-up-ection-cream.jpeg"},
{ name: "برو شوت", category: "skin", img: "images/epii-hpr-pro-shot.jpeg"},
{ name: "تونر نيو سكين", category: "skin", img: "images/epii-new-skin-toner.jpeg"},
{ name: "ماسك الكولاجين الليلي", category: "skin", img: "images/medicube-collagen-night-mask.jpeg"},
{ name: "ماسك جل بالكوجيك و الكركم", category: "skin", img: "images/medicube-kojic-turmeric-gel-mask.jpeg"},
{ name: "ماسك بالكوجيك و الكركم", category: "skin", img: "images/medicube-kojic-turmeric-mask.jpeg"},
{ name: "باد بالكوجيك و الكركم", category: "skin", img: "images/medicube-kojic-turmeric-pad.jpeg"},
{ name: "تونر بالكوجيك و الكركم", category: "skin", img: "images/medicube-kojic-turmeric-toner.jpeg"},
{ name: "ميديكيوب PDRN بالم", category: "skin", img: "images/medicube-pdrn-multi-balm.jpeg"},
{ name: "ميديكيوب PDRN ماسك الكولاجين الوردي", category: "skin", img: "images/medicube-pdrn-pink-collagen-mask.jpeg"},
{ name: "باد زيرو بور", category: "skin", img: "images/medicube-zero-pore-pad.jpeg"},
{ name: "كريم العين رقم 9", category: "skin", img: "images/numbuzin-no9-eye-cream.jpeg"},
{ name: "واقي الشمس هيالو-سيكا", category: "skin", img: "images/skin1004-hyalu-cica-sunscreen.jpeg"},
{ name: "كريم سكينورين", category: "skin", img: "images/skinoren-cram.jpeg"},
{ name: "تونر حمض الجليكوليك", category: "skin", img: "images/the-ordinary-glycolic-acid-toner.jpeg"},
{ name: "تونر الحليب للبشرة", category: "skin", img: "images/tirtir-milk-skin-toner.jpeg"},
{ name: "تونر الحليب الخفيف", category: "skin", img: "images/tirtir-milk-skin-toner-light.jpeg"},


{ name: "كريم تفتيح تصبغات الجسم", category: "body", img: "images/body-brightening-cream.jpeg"},
{ name: "غسول المناطق الحساسة", category: "body", img: "images/intimate-wash.jpeg"},
{ name: "غسول اليوسيرين للمناطق الحساسة", category: "body", img: "images/eucerin-intimate-wash.jpeg"},
{ name: "غسول الفم بنكهة الخوخ", category: "body", img: "images/mouthwash-peach.jpeg"},
{ name: "غسول الفم بنكهة الفانيلا", category: "body", img: "images/mouthwash-vanilla.jpeg"},
{ name: "غسول الفم بنكهة النعناع", category: "body", img: "images/mouthwash-mint.jpeg"},
{ name: "معجون اسنان", category: "body", img: "images/toothpaste.jpeg"},
{ name: "كريم للجسم بالعكر الفاسي", category: "body", img: "images/aker-fassi-cream.jpeg"},
{ name: "كريم للجسم بالنيلة الزرقاء", category: "body", img: "images/nila-zarka-cream.jpeg"},
{ name: "زيت تدليك بالفانيلا", category: "body", img: "images/vanilla-oil.jpeg"},
{ name: "زيت جل ملمع للجسم", category: "body", img: "images/vaseline-sunlit-glow.jpeg"},
{ name: "غسول الجسم المقشر الاحمر", category: "body", img: "images/medicube-red-cleanser.jpeg"},
{ name: "بخاخ مقشر بالكوجيك و الكركم", category: "body", img: "images/melaxin-peel-spray.jpeg"},
{ name: "الصابون البلدي المغربي بالعكر الفاسي", category: "body", img: "images/aker-fassi-soap.jpeg"},
{ name: "مقشر السكر بالعكر الفاسي", category: "body", img: "images/aker-fassi-scrub.jpeg"},
{ name: "مقشر السكر بالنيلة الزرقاء", category: "body", img: "images/nila-zarka-scrub.jpeg"},
{ name: "كريم سنفرة للوجه و الجسم", category: "body", img: "images/krem-kap-scrub.jpeg"},
{ name: "مزيل عرق فانيلا وفستق", category: "body", img: "images/medicub-deodorant.jpeg"},
{ name: "مزيل عرق شاور كلين", category: "body", img: "images/degree-shower-clean.jpeg"},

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
