let button_C = document.querySelector("#button_C");

button_C.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    sub_1.innerText = "0";   
});
let button_CE = document.querySelector("#button_CE");

button_CE.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    let current = sub_1.innerText;          // get current text
    sub_1.innerText = current.slice(0, -1);
    if (sub_1.innerText == "") {
        sub_1.innerText = "0";
    }
});

let button_0 = document.querySelector("#button_0");

button_0.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    sub_1.innerText = sub_1.innerText + "0";   
});

let button_1 = document.querySelector("#button_1");

button_1.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    if (sub_1.innerText == "0") {
        sub_1.innerText = "1";
    } else {
        sub_1.innerText = sub_1.innerText + "1";
    }  
});

let button_2 = document.querySelector("#button_2");

button_2.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    if (sub_1.innerText == "0") {
        sub_1.innerText = "2";
    } else {
        sub_1.innerText = sub_1.innerText + "2";
    } 
})

let button_3 = document.querySelector("#button_3");

button_3.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    if (sub_1.innerText == "0") {
        sub_1.innerText = "3";
    } else {
        sub_1.innerText = sub_1.innerText + "3";
    }  
})

let button_4 = document.querySelector("#button_4");

button_4.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    if (sub_1.innerText == "0") {
        sub_1.innerText = "4";
    } else {
        sub_1.innerText = sub_1.innerText + "4";
    }  
})

let button_5 = document.querySelector("#button_5");

button_5.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    if (sub_1.innerText == "0") {
        sub_1.innerText = "5";
    } else {
        sub_1.innerText = sub_1.innerText + "5";
    }  
})

let button_6 = document.querySelector("#button_6");

button_6.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    if (sub_1.innerText == "0") {
        sub_1.innerText = "6";
    } else {
        sub_1.innerText = sub_1.innerText + "6";
    } 
})

let button_7 = document.querySelector("#button_7");

button_7.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    if (sub_1.innerText == "0") {
        sub_1.innerText = "7";
    } else {
        sub_1.innerText = sub_1.innerText + "7";
    } 
})

let button_8 = document.querySelector("#button_8");

button_8.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    if (sub_1.innerText == "0") {
        sub_1.innerText = "8";
    } else {
        sub_1.innerText = sub_1.innerText + "8";
    }  
})

let button_9 = document.querySelector("#button_9");

button_9.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    if (sub_1.innerText == "0") {
        sub_1.innerText = "9";
    } else {
        sub_1.innerText = sub_1.innerText + "9";
    }  
})
let button__ = document.querySelector("#button_dot");

button__.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    if (sub_1.innerText == "0") {
        sub_1.innerText = sub_1.innerText + "."
    }else sub_1.innerText = sub_1.innerText + "."

})
let button_plus = document.querySelector("#button_plus");

button_plus.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    if (sub_1.innerText == "0") {
        sub_1.innerText = sub_1.innerText + "+"
    }else sub_1.innerText = sub_1.innerText + "+"

})
let btn_divide = document.querySelector(".btn-divide");

btn_divide.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    if (sub_1.innerText == "0") {
        sub_1.innerText = sub_1.innerText + "/"
    }else sub_1.innerText = sub_1.innerText + "/"

})

let btn_multiply = document.querySelector(".btn-multiply");

btn_multiply.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    if (sub_1.innerText == "0") {
        sub_1.innerText = sub_1.innerText + "*"
    }else sub_1.innerText = sub_1.innerText + "*"

})

let btn_minus = document.querySelector(".btn-minus");

btn_minus.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    if (sub_1.innerText == "0") {
        sub_1.innerText = sub_1.innerText + "-"
    }else sub_1.innerText = sub_1.innerText + "-"
  
})
let btn_per = document.querySelector(".but_per");

btn_per.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    if (sub_1.innerText == "0") {
        sub_1.innerText = sub_1.innerText + "*100"
    }else sub_1.innerText = sub_1.innerText + "*100"
     
})
let btn_sq = document.querySelector(".but_sqrt");

btn_sq.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    let current = parseFloat(sub_1.innerText);
    if (sub_1.innerText == "0") {
        sub_1.innerText = Math.sqrt(current ) 
    }else sub_1.innerText = Math.sqrt(current ) 
     
})

let button_equal = document.querySelector("#button_equal");

button_equal.addEventListener('click', () => {
    let sub_1 = document.querySelector("#sub-1");
    let current = sub_1.innerText
    let result = eval(current);
            sub_1.innerText = result.toFixed(2);
})