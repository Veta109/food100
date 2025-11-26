// Основа

// Создаем основной Объект с продуктами
const product = {
    plainBurger: {
        name: 'Гамбургер простой',
        price: 10000,
        kcall: 400,
        amount: 0,
        extra: [],
        get Summ() {
            return this.price * this.amount;
        },
        get Kcall() {
            return this.kcall * this.amount;
        },
        get SummExtra() {
            let summExt = 0;
            this.extra.forEach(el => {
                summExt += extraProduct[el].price;
            })
            return summExt * this.amount;
        },
        get KcallExtra() {
        let kcallExt = 0;
            this.extra.forEach(el => {
                kcallExt += extraProduct[el].kcall;
            })
            return kcallExt * this.amount;
        },
    },
    freshBurger: {
        name: 'Гамбургер FRESH',
        price: 20500,
        kcall: 500,
        amount: 0,
        extra:[],
        get Summ() {
            return this.price * this.amount;
        },
        get Kcall() {
            return this.kcall * this.amount;
        },
        get SummExtra() {
            let summExt = 0;
            this.extra.forEach(el => {
                summExt += extraProduct[el].price;
            })
            return summExt * this.amount;
        },
        get KcallExtra() {
        let kcallExt = 0;
            this.extra.forEach(el => {
                kcallExt += extraProduct[el].kcall;
            })
            return kcallExt * this.amount;
        },
    },
    freshCombo: {
        name: 'FRESH COMBO',
        price: 31900,
        kcall: 700,
        amount: 0,
        extra:[],
        get Summ() {
            return this.price * this.amount;
        },
        get Kcall() {
            return this.kcall * this.amount;
        },
        get SummExtra() {
            let summExt = 0;
            this.extra.forEach(el => {
                summExt += extraProduct[el].price;
            })
            return summExt * this.amount;
        },
        get KcallExtra() {
        let kcallExt = 0;
            this.extra.forEach(el => {
                kcallExt += extraProduct[el].kcall;
            })
            return kcallExt * this.amount;
        },
    }
}
// Создаем доп Объект с модификациями
const extraProduct = {
    doubleMayonnaise: {
        name: 'Двойной майонез',
        price: 500,
        kcall: 50
    },
    lettuce: {
        name: 'Салатный лист',
        price: 300,
        kcall: 10
    },
    cheese: {
        name: 'Сыр',
        price: 400,
        kcall: 30
    }
}

let timer = document.querySelector(".header__timer-extra"),
    productBtns = document.querySelectorAll(".main__product-btn"),
    productsInfo = document.querySelectorAll(".main__product-info"),
    checkboxes = document.querySelectorAll(".main__product-checkbox"),
    // extras = document.querySelectorAll(".main__product-extraProduct"),
    view = document.querySelector(".view"),
    viewImg = view.querySelector("img"),
    viewCloseBtn = document.querySelector(".view__close"),
    receipt = document.querySelector(".receipt"),
    receiptList = document.querySelector(".receipt__window-out"),
    orderBtn = document.querySelector(".addCart"),
    payBtn = document.querySelector(".receipt__window-btn"),
    totalPrice = document.querySelector(".totalPrice"),
    totalKcalls = document.querySelector(".totalKcalls");

productBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        let parent = btn.closest(".main__product"),
            parentId = parent.getAttribute("id"),
            amountOfProduct = parent.querySelector(".main__product-num");

        if (btn.classList.contains("plus")) {
            product[parentId].amount++;
            totalSum(parent, parentId);
            totalKcall(parent, parentId);
            console.log(product[parentId].amount);
        } else if (btn.classList.contains("minus")) {
            if (product[parentId].amount == 0) {
                product[parentId].amount = 0
            } else {
                product[parentId].amount--;
                totalSum(parent, parentId);
                totalKcall(parent, parentId);
                console.log(product[parentId].amount);
            }
        } else {
            console.log("Error!");
        }
        amountOfProduct.innerHTML = product[parentId].amount;
        console.log(product);
    })
});

function totalSum(item, itemId) {
    let totalSummVal = item.querySelector(".main__product-price");
    totalSummVal.innerHTML = (product[itemId].Summ + product[itemId].SummExtra).toLocaleString() + " сум";
}

function totalKcall(item, itemId) {
    let totalKcallVal = item.querySelector(".main__product-kcall");
    totalKcallVal.innerHTML = (product[itemId].Kcall + product[itemId].KcallExtra).toLocaleString() + " ккал";
}


orderBtn.addEventListener("click", () => {
    receipt.classList.add("active");
    order();
});

function order() {
    receiptList.innerHTML= "";
    let totalSummCount = 0,
        totalKcallsCount = 0;
    const productList = [];
    for (const key in product) {
        let productObj = product[key];
        if (productObj.amount) {
            productList.push(productObj);
        }
    }

    productList.forEach((proList) => {
        totalSummCount += proList.Summ + proList.SummExtra;
        totalKcallsCount += proList.Kcall + proList.KcallExtra;
        receiptList.innerHTML += productAdd(proList); 
        // console.log(proList);
        proList.extra.forEach((extr) => {
            receiptList.innerHTML += extraAdd(extraProduct[extr]);
        } )
    });
    
    totalPrice.innerHTML = `Итого: ${totalSummCount.toLocaleString()} сум`;
    totalKcalls.innerHTML = `${totalKcallsCount} ккал`;
};

checkboxes.forEach(el => {
    el.addEventListener("click", ()=>{
        let parentExtra = el.closest(".main__product"),
            parentExtraId = parentExtra.getAttribute("id"),
            extraInfo = el.getAttribute("data-extra"),
            extrasList = product[parentExtraId].extra;
        if (el.checked) {
            extrasList.push(extraInfo);
        }
        else{
            for(let i = 0; i < extrasList.length; i++){
                if(extrasList[i] == extraInfo){
                    extrasList.splice(i, 1);
                }
            }
        }
        totalSum(parentExtra, parentExtraId);
        totalKcall(parentExtra, parentExtraId);
    });
})



function productAdd(product) {
    let {name, amount, Summ, SummExtra, Kcall, KcallExtra} = product;
    return`                   
     <div class="receipt__window-product">
        <div class="receipt__window-product_desc">
            <p class="receipt__window-product_desc-name">${name} - ${amount}</p>
            <p class="receipt__window-product_desc-price">${(Summ + SummExtra).toLocaleString()} сум</p>
            <p class="receipt__window-product_desc-kcall">${(Kcall + KcallExtra).toLocaleString()} ккал</p>
        </div>
    </div>  `
};

payBtn.addEventListener("click", () => {
    receipt.classList.remove("active");
    location.reload();    //https://developer.mozilla.org/ru/docs/Web/API/Location/reload
});



function extraAdd(extraObj) {
    return `
        <p class="receipt__window-product_desc-extars"> ${extraObj.name}</p>
    `
};

// function totalPriceCount() {
//     let price = 0;
//     for (const key in product) {
//         price += product[key].Summ;
//     }
//     return price.toLocaleString();
// };


//banner
productsInfo.forEach((el) => {
    el.addEventListener("click", () => {
        let img = el.querySelector("img");
        let imgSrc = img.getAttribute("src");
        view.classList.add("active");
        viewImg.setAttribute("src", imgSrc);
    });
});

viewCloseBtn.addEventListener("click", () => {
    view.classList.remove("active");
});


// счетчик
let count = 0;
function startTimer() {
    timer.innerHTML = count;
    count++;
    let speed;

    if (count <= 50) {
        speed = 20;
    }
    else if (count > 50 && count <= 75) {
        speed = 45;
    }
    else if (count > 75 && count <= 100) {
        speed = 90;
    }

    if (count <= 100) {
        setTimeout(() => startTimer(), speed);
    }
};
startTimer();