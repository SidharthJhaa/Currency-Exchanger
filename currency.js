const Base_URL = "https://api.frankfurter.app/latest?";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("#msgbtn")
let fromcurrency = document.getElementById("fromCurrency");
let tocurrency = document.getElementById("toCurrency");
const msg = document.querySelector(".msg p");
for(let select of dropdowns){
    for(let CurrCode in countryList){
        let option = document.createElement("option");
        option.value = CurrCode;
        option.innerText = CurrCode;
        if(select.id === "fromCurrency" && CurrCode === "USD"){
            option.selected = true;
        } else if(select.id === "toCurrency" && CurrCode === "INR"){
            option.selected = true;
        }
        select.append(option);
    }
    select.addEventListener("change", (evt) =>{
        loadflag(evt.target);
    })
}
const loadflag = () =>{
    let fromCurrency = document.getElementById("fromCurrency").value;
    let toCurrency = document.getElementById("toCurrency").value;
    document.getElementById("fromImg").src = `https://flagsapi.com/${countryList[fromCurrency]}/flat/64.png`;
    document.getElementById("toImg").src = `https://flagsapi.com/${countryList[toCurrency]}/flat/64.png`;
}
btn.addEventListener("click", async (evt)=>{
    evt.preventDefault();
    let amount = document.querySelector("#amount")
    let amountval = amount.value;
    if(amountval === "" || amountval <= "0"){
        amountval = "1";
        amount.value = "1";
    }

    const URL = ` ${Base_URL}from=${fromcurrency.value}&to=${tocurrency.value}&amount=${amountval};`;
    let response = await fetch(URL);
    let data = await response.json();
    console.log(data);
    msg.innerText = `${amountval} ${fromcurrency.value} = ${data.rates[tocurrency.value]} ${tocurrency.value}`;

});