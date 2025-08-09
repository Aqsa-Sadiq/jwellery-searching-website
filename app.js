//object to store jewelry sets

var sets = {
  deluxe_polki: {
    gold_affair: {
      setName: "Gold Affair",
      type: "polki",
      available: true,
      colour: "gold",
      price: "RS 1,50,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/AFB4D19F-78C5-4B00-A0AE-9DB015BF432D.jpg?v=1727891810&width=360"
    },
    ranisa_necklace_set: {
      setName: "Ranisa Necklace Set",
      type: "polki",
      available: true,
      colour: "green and white",
      price: "RS 2,50,000",
    image:"https://www.zevargram.com.pk/cdn/shop/files/IMG-6185.jpg?v=1698846884&width=360"
    },
    fallak: {
      setName: "Fallak",
      type: "polki",
      available: true,
      colour: "bottle green and white",
      price: "RS 2,40,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/IMG-3063_fe186458-0475-4dcc-8b69-f07e6267fb99.jpg?v=1708182049&width=360"
    },
    haniya: {
      setName: "Haniya",
      type: "polki",
      available: true,
      colour: "golden and white",
      price: "RS 3,40,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/image_944c072a-310a-43fb-9e1a-6bf28908bdc6.jpg?v=1683468856&width=360"
    },
    nisha: {
      setName: "Nisha",
      type: "polki",
      available: true,
      colour: "maroon and white",
      price: "RS 3,40,000",
      image:"https://www.zevargram.com.pk/cdn/shop/products/IMG20220910172830-01.jpg?v=1666528895&width=360"
    }
  },

  matha_patti: {
    sheesh_mathapatti: {
      setName: "Sheesh Matha Patti",
      type: "metal gold",
      available: true,
      colour: "green and white",
      price: "RS 10,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/FB62C090-A161-4C24-A498-DABAD93CDD01.jpg?v=1739184755&width=360"
    },
    ansa_mathapatti: {
      setName: "Ansa Matha Patti",
      type: "shesha gold",
      available: true,
      colour: "green and white",
      price: "Rs 14,000",
    image:"https://www.zevargram.com.pk/cdn/shop/files/EB5EBEC4-FD04-4A37-8168-7FFF7F04424E.jpg?v=1708338483&width=360"
    },
    aleezy_mathapatti: {
      setName: "Aleezy Matha Patti",
      type: "kundan",
      available: true,
      colour: "golden and white",
      price: "RS 40,000",
      image:"https://www.zevargram.com.pk/cdn/shop/products/Screenshot_2022-04-08-23-53-00-10_1c337646f29875672b5a61192b9010f9.jpg?v=1649444392&width=360"
    },
    faiza_braid_piece: {
      setName: "Faiza Braid Piece",
      type: "polki",
      available: true,
      colour: "golden and white",
      price: "RS 9,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/CE6FAC95-432D-445A-A3E5-C2800E4B8007.jpg?v=1740426799&width=360"
    },
    mubah: {
      setName: "Mubah",
      type: "moti and polki",
      available: true,
      colour: "white and bootle green",
      price: "RS 18,000",
      image:"https://www.zevargram.com.pk/cdn/shop/products/IMG20220910172830-01.jpg?v=1666528895&width=360"
    }
  },


  american_diamante: {
    opal: {
      setName: "Opal",
      type: "stone",
      available: true,
      colour: "white",
      price: "RS 58,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/9C28162C-A164-450C-8FBB-01EA46F50BA4.jpg?v=1736242154&width=360"
    },
    olivia: {
      setName: "Olivia",
      type: "shesha gold",
      available: true,
      colour: "zarkoon",
      price: "Rs 45,000",
    image:"https://www.zevargram.com.pk/cdn/shop/files/D8069FC7-4329-4011-BEFA-3ECB6A8000C7.jpg?v=1735140276&width=360"
    },
    soha: {
      setName: "Soha",
      type: "rohodium and zarkoonia",
      available: true,
      colour: "white",
      price: "RS 12,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/5764EA58-DDE0-43F3-819A-909C52B94CF7.jpg?v=1734892891&width=360"
    },
    aurum: {
      setName: "Aurum",
      type: "white zarkoon",
      available: true,
      colour:"silver",
      price: "RS 35,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/CA92DD67-1161-4307-AF2D-2052CD3DB5A9.jpg?v=1736243089&width=360"
    },
    velour: {
      setName: "Velour",
      type: "white zarkoon with simildus",
      available: true,
      colour: "white and bottle green",
      price: "RS 68,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/44ECD2C8-13A0-44C4-8A1B-CAD8AD1DC278.jpg?v=1736243286&width=360"
    }
  },

  hyderabadi_heritage: {
    mahira: {
      setName: "Mahira",
      type: "gold plated",
      available: true,
      colour: "golden",
      price: "RS 8,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/B8A2C4C9-B109-4249-94B5-13C2A520BEAA.jpg?v=1734431811&width=360"
    },
    hurab: {
      setName: "Hurab",
      type: "gold plated with nagina",
      available: true,
      colour: "maroon white",
      price: "Rs 16,000",
    image:"https://www.zevargram.com.pk/cdn/shop/files/E8C3DB85-C4DB-41F7-9DEF-D52BE7ECA5E5.jpg?v=1744831405&width=360"
    },
    abira: {
      setName: "Abira",
      type: "beads with nagina gold palated",
      available: true,
      colour: "white and green nagina with beads",
      price: "RS 55,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/B459140C-30CA-4FBE-AB83-3EAE44D80F94.jpg?v=1727885785&width=360"
    },
    zoha: {
      setName: "Zoha",
      type: "gold plated with moti",
      available: true,
      colour:"gold and ocean blue",
      price: "RS 25,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/A480BAB1-F310-4594-9632-07F46CB0BA51.jpg?v=1753822316&width=360"
    },
    sanam: {
      setName: "Sanam",
      type: "gold plated",
      available: true,
      colour: "golden",
      price: "RS 65,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/5504A484-FA70-4695-96E3-DCBEC9C1FE8A.jpg?v=1726841619&width=360"
    }
  }


   ,thappa_deluxe: {
    nimrah_gold: {
      setName: "Nimrah Gold",
      type: "zarkoon plus gold plated",
      available: true,
      colour: "golden and white",
      price: "RS 35,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/E6ED6EA4-6B85-46AF-A474-D344127D0832.jpg?v=1708101907&width=360"
    },
    aira: {
      setName: "Aira",
      type: "gold plated with polki",
      available: true,
      colour: "green and white",
      price: "Rs 45,000",
    image:"https://www.zevargram.com.pk/cdn/shop/files/7768F270-4195-4545-96E7-5CBF913EEE0E.jpg?v=1747411911&width=360"
    },
    gulposh: {
      setName: "GulPosh",
      type: "beads with nagina zarkoon",
      available: true,
      colour: "whitem green and pink with beads",
      price: "RS 55,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/4809BBAF-0359-44DA-9DF5-F7C8997BCBC7.jpg?v=1708958733&width=360"
    },
    isra: {
      setName: "Isra",
      type: "gold plated with moti",
      available: true,
      colour:"gold and white",
      price: "RS 45,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/3D9B514D-137D-4D6F-8407-DFDF8B792734.jpg?v=1701339972&width=360"
    },
    sajjal: {
      setName: "Sajjal",
      type: "gold plated",
      available: true,
      colour: "golden and maroon",
      price: "RS 55,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/image_12313650-ed59-4814-8d19-5be5d0dcdde7.jpg?v=1683989501&width=360"
    }
  }


  ,earings_and_bindiya: {
    amroz: {
      setName: "Amroz",
      type: "zarkoon plus gold plated",
      available: true,
      colour: "golden and white",
      price: "RS 21,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/3B78EE8B-2135-4295-9FCC-FF9350B74887.jpg?v=1729259169&width=360"
    },
    beauty: {
      setName: "Beauty",
      type: "gold plated",
      available: true,
      colour: "green,pink and white",
      price: "Rs 18,000",
    image:"https://www.zevargram.com.pk/cdn/shop/files/3C8D1E99-89B5-492B-8AA0-68DE8E7C6A02.jpg?v=1730625054&width=360"
    },
    ivry: {
      setName: "Ivry",
      type:"gold plated with nagina zarkoon",
      available: true,
      colour: "white green",
      price: "RS 35,00",
      image:"https://www.zevargram.com.pk/cdn/shop/products/IMG_20220527_195420_1_-01.jpg?v=1674492625&width=360"
    },
    minahil: {
      setName: "Minahil",
      type: "gold plated with kundan",
      available: true,
      colour:"maroon and white",
      price: "RS 12,000",
      image:"https://www.zevargram.com.pk/cdn/shop/files/B2244402-C742-40DA-B276-4F4B6129D40E.jpg?v=1742571356&width=360"
    },
    khwab: {
      setName: "Khwab",
      type: "gold plated",
      available: true,
      colour: "puple,golden and white",
      price: "RS 14,500",
      image:"https://www.zevargram.com.pk/cdn/shop/files/A2FB90C9-8A2D-402B-BD41-AB1D9C575D35.jpg?v=1728320555&width=360"
    }
  }
  //selected categories
}; 
var categories =document.getElementById("categories");
var articles =document.getElementById("articles");
for(var key in sets){
categories.innerHTML += `<option value='${key}'>${key}</option>`
};

// categories changing event
function selectcategories() {
  articles.innerHTML = "<option value=''>select articles</option>";
  setDetails.innerHTML = ""; 
  var selectedCategory = categories.value;

  if (selectedCategory && sets[selectedCategory]) {
    let firstKey = null;

    for (var key in sets[selectedCategory]) {
      let item = sets[selectedCategory][key];
      if (!firstKey) firstKey = key; 
      articles.innerHTML += `<option value="${key}">${item.setName}</option>`;
    }

    if (firstKey) {
      articles.value = firstKey;
      articles.onchange(); 
    }
  }
}


// articles changing event
articles.onchange = function () {
  var category = categories.value;
  var article = articles.value;
  var detailsBox = document.getElementById("setDetails");

  if (category && article) {
    var selectedItem = sets[category][article];

    // Show result in HTML
    if (selectedItem) {
    detailsBox.innerHTML = `
      <div class="result-card">
        <img src="${selectedItem.image}" alt="${selectedItem.setName}">
        <h3>${selectedItem.setName}</h3>
        <p><strong>Type:</strong> ${selectedItem.type}</p>
        <p><strong>Colour:</strong> ${selectedItem.colour}</p>
        <p><strong>Price:</strong> ${selectedItem.price}</p>
        <p><strong>Available:</strong> ${selectedItem.available ? 'Yes' : 'No'}</p>
      </div>
    `;
  }
}
     else {
      detailsBox.innerHTML = "";
    }
  };
