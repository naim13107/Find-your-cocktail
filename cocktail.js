
const random = String.fromCharCode(97 + Math.floor(Math.random() * 26));

fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?f=${random}`)
.then(res => res.json())
.then(data => {
    display(data) ;
});



const  display = (data) => {
    
    const productcontainer = document.getElementById("product-container")

    data.drinks.forEach(element => {
        
        const div = document.createElement('div');
        div.classList.add("card")

        div.innerHTML = `
       
        <img class="card-img img-fluid" src="${element.strDrinkThumb}" alt="">
        <h3 class="text-center">Name : ${element.strGlass}</h3>
        <h4 class="text-center">Category : ${element.strCategory}</h4>
        <p class="text-center">Instruction : ${element.strInstructions.slice(0,15)}</p>
        <button class="btn-card" onclick="handlecart('${element.strGlass}', '${element.strDrinkThumb}')">
            Add To Group
            </button>
        </button>
            <button class="btn-card2" onclick="showDetails('${element.strGlass}', '${element.strDrink}', '${element.strDrinkThumb}', '${element.strAlcoholic}','${element.strCategory}','${element.strInstructions}', '${element.strVideo}')">Details</button>
           `;

        productcontainer.appendChild(div);
  
    });

};






const searchbar = document.getElementById("search-bar");
const searchbtn = document.getElementById("search-btn");

searchbtn.addEventListener("click",(e)=>{
    searchcall();
})

searchbar.addEventListener("keypress",(e)=>{
    if(e.key=='Enter'){
        searchcall();
    }
})




const searchcall = ()=>{
  const inputvalue = document.getElementById("search-bar").value ;
  const productcontainer = document.getElementById("product-container");
  productcontainer.innerHTML="";
  if(inputvalue==""){
    productcontainer.innerHTML=`
    <h1 class="text-center">Please Give a Drink Name </h1>`;
  }

  fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${inputvalue}`)
  .then(res => res.json())
  .then(data => {
      console.log(data);

      if(!data.drinks){
        productcontainer.innerHTML=`
        <div>
        <h1 class="text-center" >Drink Not Found</h1>
        <h3 class="text-center">Search By Different name</h3>
        </div>
        `;
        return;
      }

      data.drinks.forEach(element => {

        const div = document.createElement('div');
        div.classList.add("card")

        div.innerHTML = `
            <img class="card-img img-fluid" src="${element.strDrinkThumb}" alt="">
            <h3 class="text-center">Name : ${element.strGlass}</h3>
            <h4 class="text-center">Category : ${element.strCategory}</h4>
            <p class="text-center">Instruction : ${element.strInstructions.slice(0,15)}</p>
            <button class="btn-card" onclick="handlecart('${element.strGlass}', '${element.strDrinkThumb}')">
            Add To Group
            </button>
            <button class="btn-card2" onclick="showDetails('${element.strGlass}', '${element.strDrink}','${element.strDrinkThumb}', '${element.strAlcoholic}','${element.strCategory}','${element.strInstructions}', '${element.strVideo}')">Details</button>
           `;

          productcontainer.appendChild(div);


       
      });
   });

};



let cartCount = 0;
let cartSerial = 1; 
  
const handlecart = (name,img) =>{
    
   
    const cartcontainer = document.getElementById("in-cart-container");
    const totalCount = document.getElementById("totalcount");

    if (cartCount >= 7) {
    alert("You cannot add more than 7 items to the cart");
    return;
    }

    const div = document.createElement('div');
    div.classList.add("cart-content","row");
    
    div.innerHTML = `
       <span class="col-2">${cartSerial}</span>
       <img class ="col-5 cart-img img-fluid"  src="${img}" alt="logo">
       <h5 class="col-5 text-center">${name}</h5>
       <hr>
       `;
    cartcontainer.appendChild(div);

    cartCount++;
    cartSerial++;
    
    totalCount.innerText = cartCount;
  
}

const showDetails = (name,drinkname, img, type,Category, instruction, youtubeLink) => {
    const modalBody = document.getElementById("modal-body");
    
    modalBody.innerHTML = `
        <div class="text-center">
            <img src="${img}" alt="${name}" class="img-fluid rounded mb-3" style="max-height: 300px;">

            <h3>${name}</h3>
            
            <h5>Drink name : ${drinkname}</h5>
            <h5>Type : ${type}</h5>

            <h5>Category : ${Category} </h5>

            

            <p><strong>Instructions:</strong> ${instruction}</p>

            <a href="${youtubeLink}" target="_blank" class="btn btn-danger">
             <i class="fab fa-youtube"></i> Watch on YouTube
            </a>
            
            
        </div>
    `;
    
    const modal = new bootstrap.Modal(document.getElementById('drinkModal'));
    modal.show();
}