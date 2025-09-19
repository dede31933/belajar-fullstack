const fs = require("fs");

async function fetchAndSave() {
  try{
    const res = await fetch("https://cataas.com/api/cats?limit=10&skip=0");
    const data = await res.json();
    
    console.log("jumlah data:", data.length);
    
    fs.writeFileSync("result.json", JSON.stringify(data, null,2));
    
    console.log("data berhasil di simpan ke resault .json")
  }catch(err){
    console.error("gagal fetch data:",err.massage);
  }
}

fetchAndSave();