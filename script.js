// تحديد روابط الصفحة الحالية
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    if (link.href === window.location.href) {
        link.style.color = "#00e5ff";
        link.style.fontWeight = "bold";
    }
});

// إضافة سنة المشروع تلقائياً
const footer = document.querySelector("footer");

if (footer) {
    const year = document.createElement("p");
    year.textContent = "© " + new Date().getFullYear();
    footer.appendChild(year);
}

// رسالة ترحيب في وحدة التحكم
console.log("Cyber Security Website Loaded Successfully");
