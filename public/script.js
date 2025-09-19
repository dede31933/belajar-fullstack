let skip = 0;                
let currentTag = "";         

// ambil & tampilkan kucing dari API
async function loadCats(tag = "", append = false) {
  try {
    let url = `https://cataas.com/api/cats?skip=${skip}`;
if (tag) url = `https://cataas.com/api/cats?tags=${tag}&skip=${skip}`;
    const res = await fetch(url);    
    const data = await res.json();   

    const container = document.getElementById("cats"); 
    if (!append) container.innerHTML = ""; 

    if (data.length === 0 && !append) {
      container.innerHTML = "<p class='col-span-full text-center text-gray-500'>No cats found 😿</p>";
      return;
    }

    for (let cat of data) {
      const imgUrl = `https://cataas.com/cat/${cat.id}`; 
      const img = document.createElement("img");
      img.src = imgUrl;           
      img.loading = "lazy";       
      img.className = "w-full h-40 object-cover rounded-xl shadow cursor-pointer"; 
      img.addEventListener("click", () => opencapital(cat, imgUrl));
      container.appendChild(img); 
    }
  } catch (err) {
    console.log("Error:", err); 
  }
}

// ambil daftar tag dari API & buat tombol
async function loadTags() {
  const res = await fetch("https://cataas.com/api/tags"); 
  const tags = await res.json(); 
  const tagsList = document.getElementById("tagsList");   
  tagsList.innerHTML = "";

  tags.slice(0, 20).forEach(tag => { 
    const btn = document.createElement("button"); 
    btn.innerText = tag; 
    btn.className = "px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"; 
    btn.addEventListener("click", () => {
      currentTag = tag; 
      skip = 0; 
      loadCats(tag); 
    });
    tagsList.appendChild(btn); 
  });
}

// tampilkan detail kucing di modal
function opencapital(cat, imgUrl) {
  document.getElementById("capitalImg").src = imgUrl;                   
  document.getElementById("capitalId").innerText = cat.id;              
  document.getElementById("capitalTags").innerText = cat.tags.join(", ") || "None"; 
  document.getElementById("capitalMime").innerText = cat.mimetype;      
  document.getElementById("capitalDate").innerText = new Date(cat.createdAt).toLocaleString(); 
  document.getElementById("downloadBtn").href = imgUrl;                 
  document.getElementById("capital").classList.remove("hidden");        
}

// tutup modal detail
document.getElementById("closecapital").addEventListener("click", () => {
  document.getElementById("capital").classList.add("hidden");
});

// cari kucing pakai tombol
document.getElementById("searchBtn").addEventListener("click", () => {
  const keyword = document.getElementById("searchInput").value.trim();
  currentTag = keyword;
  skip = 0;
  loadCats(keyword);
});

// cari kucing pakai enter
document.getElementById("searchInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const keyword = e.target.value.trim();
    currentTag = keyword;
    skip = 0;
    loadCats(keyword);
  }
});

// load kucing tambahan (pagination)
document.getElementById("loadMoreBtn").addEventListener("click", () => {
  skip += 10; 
  loadCats(currentTag, true); 
});

// load awal
loadCats();
loadTags();
