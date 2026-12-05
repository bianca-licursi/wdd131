const STORAGE_KEY = "reviewCount";

let reviewCount = Number(localStorage.getItem(STORAGE_KEY)) || 0;
reviewCount++;
localStorage.setItem(STORAGE_KEY, reviewCount);

document.querySelector("#reviewCount").textContent = reviewCount;
document.querySelector("#reviewWord").textContent = reviewCount === 1 ? "review" : "reviews";

// Footer
document.querySelector("#currentyear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = document.lastModified;