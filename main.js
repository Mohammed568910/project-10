// بيانات الأشخاص
const people = [
  {
    name: "Ahmed Ali",
    desc: "Front-end Developer",
    img: "5-Web-Design.png"
  },
  {
    name: "Sara Mohamed",
    desc: "UI/UX Designer",
    img: "1-Ui-Ux.png"
  },
  {
    name: "Omar Hassan",
    desc: "Back-end Engineer",
    img: "download (2).png"
  }
];

// div الرئيسي
const cardsContainer = document.getElementById("cards");

// إنشاء 3 كروت
for (let person of people) {

  // الكارت
  const card = document.createElement("div");
  card.setAttribute("class", "card");

  // اسم الشخص
  const h2 = document.createElement("h2");
  h2.appendChild(document.createTextNode(person.name));

  // الوصف
  const p = document.createElement("p");
  p.appendChild(document.createTextNode(person.desc));

  // الصورة
  const img = document.createElement("img");
  img.setAttribute(  "src" , person.img);
  img.setAttribute("alt", "5-Web-Design.png" + person.name);
  img.style.width = "80px";
  img.style.height = "80px";
  img.style.objectFit = "cover";


  // تجميع العناصر داخل الكارت
  card.appendChild(h2);
  card.appendChild(p);
  card.appendChild(img);

  // إضافة الكارت للـ div الرئيسي
  cardsContainer.appendChild(card);
}

// تغيير لون الخلفية لكل كارت بلون مختلف
const allCards = document.querySelectorAll(".card");

allCards.forEach((card, index) => {
  const colors = ["#ffe6e6", "#e6ffe6", "#e6e6ff"];
  card.style.backgroundColor = colors[index]; // لون مختلف لكل كارت
});
