// show real products

const products = [
  {
    name: "Sporty Chair",
    headline: "EJ 100 Ox Chair Headline",
    price: "$3400",
    id: 1,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrAuR99bo1-h2a5D8lBA8t6FyzqLVj8H04cg&s",
  },
  {
    name: "Aero Wireless Earbuds",
    headline: "Crystal Clear Sound & Deep Bass",
    price: "$120",
    id: 2,
    image:
      "https://www.fireboltt.com/cdn/shop/files/electric-blue_1_1080x.png?v=1759298357",
  },
  {
    name: "ProMax Smartwatch",
    headline: "Track Fitness, Calls & Notifications",
    price: "$199",
    id: 3,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7FGG1brW6R14yJ08puq7eqwjo3IWuUCE5_w&s",
  },
  {
    name: "Titan Steel Water Bottle",
    headline: "Keeps Water Hot & Cold for 24 Hours",
    price: "$35",
    id: 4,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgYCn5d-w5cdrJAs4PhjS_vETfcmbJA_4tgQ&s",
  },
  {
    name: "Nova Air Purifier",
    headline: "Removes 99.99% Dust & Allergens",
    price: "$250",
    id: 5,
    image:
      "https://sterra.sg/cdn/shop/files/Sterra_SG_Website_Web_2.0_PDP_Gallery_Image_AP_-_Nova_-_2.png?v=1756365474&width=1080",
  },
  {
    name: "UrbanFlex Sneakers",
    headline: "Lightweight & Stylish Running Shoes",
    price: "$80",
    id: 6,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaIGOPnE3FFb1HDejee9fVfdW07OidsTm6VQ&s",
  },
  {
    name: "TechVision Laptop 15",
    headline: "Slim Design, i7 Processor, 16GB RAM",
    price: "$1200",
    id: 7,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJydfM3IwJTwygLuAOkNnmqNX6lwF9GcVtVA&s",
  },
  {
    name: "GalaxyDesk RGB Lamp",
    headline: "Touch-Control LED Desk Lamp",
    price: "$45",
    id: 8,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREG2j7KOckuWwFOPlzNt4IEjLtI97KigY9vg&s",
  },
  {
    name: "SoftCloud Pillow",
    headline: "Memory Foam Orthopedic Comfort",
    price: "$60",
    id: 9,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVd0fRny_hwZ3xqwQZWHsykoGdaHeJU5IDUg&s",
  },
  {
    name: "Vintage Leather Wallet",
    headline: "Handcrafted Italian Leather",
    price: "$50",
    id: 10,
    image: "https://craftandglory.in/cdn/shop/products/85.png?v=1655624729",
  },
  {
    name: "HomeChef Mixer Grinder",
    headline: "Powerful 750W Motor for Fast Grinding",
    price: "$110",
    id: 11,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2u4HL8XYJ5WhQkBhJ4KK69hokXEFc3hiG_w&s",
  },
  {
    name: "Crystal Glass Set",
    headline: "Premium 6-Piece Luxury Glassware",
    price: "$85",
    id: 12,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvO5B9dB55esYP-jJ0Bz1lrA6IqbtrPUiA6A&s",
  },
  {
    name: "ZenYoga Mat",
    headline: "Anti-Slip Sweat Proof Yoga Mat",
    price: "$40",
    id: 13,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyhkuDpgp4-14bDczr7ncADij8Mm1Cz1GNXA&s",
  },
  {
    name: "SoundBlaster Bluetooth Speaker",
    headline: "Deep Bass, Extra Loud Portable Speaker",
    price: "$95",
    id: 14,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO2u11F8l5m6u6RbBvCm4CQT31xmyGg4WPtQ&s",
  },
  {
    name: "Gourmet Coffee Maker",
    headline: "Brew Fresh Coffee in Minutes",
    price: "$130",
    id: 15,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMtrcwi2T1sS0Vu_kTlKuAnl8Ohqzhedxe2g&s",
  },
  {
    name: "MegaPower Bank 20000mAh",
    headline: "Fast Charging, Dual USB Output",
    price: "$55",
    id: 16,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReFXeGe6HMUj6TiZlLkJ8fYhVpDk6Ttk_yVw&s",
  },
  {
    name: "DecorLine Wall Clock",
    headline: "Minimal Modern Design Clock",
    price: "$25",
    id: 17,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpOWEnV1q84QV96x8k9ubEyBJywI7RZjVEGQ&s",
  },
  {
    name: "Royal Plush Blanket",
    headline: "Super Soft Winter Blanket",
    price: "$70",
    id: 18,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeDU9H5wwTIwb8lw-plIhjWoa0o5RWT6BZIA&s",
  },
  {
    name: "SmartHome Security Camera",
    headline: "Night Vision, Motion Alerts, 1080p",
    price: "$150",
    id: 19,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStvoLvJhDemUUhda3c_IWGc_qz3ZOkqxM83w&s",
  },
  {
    name: "MiniJuice Portable Blender",
    headline: "Rechargeable Travel Blender",
    price: "$65",
    id: 20,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9wVjY0OF8De7LGHfarLNAHjOWGLoD3Zdugg&s",
  },
];

const productsElement = document.querySelector(".products");

function showAllProdcuts(prodcutsDetails) {
  let clutter = "";
  prodcutsDetails.forEach((obj, index) => {
    clutter += `<div id="${obj.id}" class="product w-[300px]  rounded-xl p-2 bg-white">
                <div class="image w-full h-[13rem] bg-zinc-200 rounded-xl overflow-hidden"><img class="w-full h-full object-cover object-center" src=${obj.image}/></div>
                <div class="data w-full px-2 py-5">
                    <h1 class="font-semibold text-xl leading-none tracking-tight">${obj.headline}</h1>
                    <div class="flex justify-between w-full items-center mt-2">
                        <div class="w-1/2">
                            <h3 class="font-semibold opacity-20">${obj.name}.</h3>
                            <h4 class="font-semibold mt-2">${obj.price}</h4>
                        </div>
                        <button class="w-10 h-10 add rounded-full shader text-yellow-400"><i
                                class="ri-add-line add"></i></button>
                    </div>
                </div>
            </div>`;
  });

  productsElement.innerHTML = clutter;
}
showAllProdcuts(products);




















// show real popular products

let popular = [
  {
    name: "Toys for Kids",
    headline: "Unbreakable toys",
    price: "$70",
    image:
      "https://toyloft.in/cdn/shop/files/MusicalRabbitToyForKids_10.jpg?v=1725533126",
  },
  {
    name: "kids bycycle",
    headline: "Sport By-cycle",
    price: "$150",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-0UQPggnBiWScyU-MXtw442GImZkik96aJw&s",
  },
  {
    name: "Aeroplane",
    headline: "Aroplane Air jer",
    price: "$65",
    image:
      "https://i.ytimg.com/vi/DPARJfbDjFY/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBdX8aEjzp0LozLRPfkyBowcp5G9Q",
  },
];

const populars = document.querySelector(".populars");
function showPopularProduct(data) {
  let clutter = "";
  data.forEach((obj, index) => {
    clutter += ` <div class="popular bg-white p-2 rounded-2xl flex items-start gap-3 w-[30.33%] flex-shrink-0">
                    <div class="w-20 h-20 bg-red-500 flex-shrink-0 rounded-2xl border-4 border-white overflow-hidden">
                        <img class="w-full h-full object-cover"
                            src=${obj.image}
                            alt="">
                    </div>
                    <div class="data py-2 w-full">
                        <h1 class="leading-none font-semibold">${obj.headline}</h1>
                        <h4 class="leading-none mt-2 text-sm font-semibold opacity-20">${obj.name}</h4>
                        <h4 class="mt-3 font-semibold text-zinc-500">${obj.price}</h4>
                    </div>
                </div>`;
  });

  populars.innerHTML = clutter;
}
showPopularProduct(popular);














// on click of product add button add to it the cart
let cart = [];
productsElement.addEventListener("click", (e) => {
  if (e.target.classList.contains("add")) {
    const productCard = e.target.closest(".product");
    if (!productCard) return; // not clicked inside a product
    // console.log(productCard.id);

    const obj = products.find(
      (item, index) => item.id === Number(productCard.id)
    );
    cart.push(obj);

    console.log(cart);
  }

});




const carticon  = document.querySelector(".carticon")
let flag = 0
carticon.addEventListener("click",(e)=>{
  
  if(flag === 0){
    document.querySelector(".cartexpnd").style.display = 'flex'
     let clutter = "";
  cart.forEach((item,index)=>{   
    clutter+=` <div class="flex justify-between gap-5 align-center">
                    <img src=${item.image} alt="" class="h-20 w-20 rounded-md">
                    <div class="w-[70%]">
                        <h3><b>${item.name}</b></h3>
                        <span>${item.price}</span>
                    </div>
                 </div>
`
  })

  document.querySelector(".cartexpnd").innerHTML = clutter;
  flag = 1

  }else{
    document.querySelector(".cartexpnd").style.display = 'none'
    flag = 0
  }


 

})





