// async(){
//     let url= "https://v6.exchangerate-api.com/v6/a4fe376c9ed8dd001a8aeddb/latest/usd"
//     amount=100
//     let pranay=await fetch(url)
//     let data = await pranay.json();

//     let rate = data[from][to];

//     let result = amount * rate;

//     console.log(result);

// }()
const btn=document.querySelector("form button")
const dropdown = document.querySelectorAll(".dropdown select")
const fromcurr = document.querySelector(".from select")
const tocurr = document.querySelector(".TO select")
const msg = document.querySelector(".msg")
// const amount = document.querySelector(".amount input")
for (let select of dropdown){
    for(currcode in countryList){
        let newoption = document.createElement("option")
        newoption.innerText=currcode
        newoption.value=currcode
        
        if(select.name === "form" &&  currcode ==="USD"){
            newoption.selected="selected"
        }
        else if(select.name==="TO" && currcode === "INR"){
            newoption.selected="selected"
        }
        select.append(newoption);
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target)
    })
}


const updateFlag = (Element)=>{
    // console.log(Element)
    let currcode=Element.value;
    // console.log(currcode)
    let countrycode=countryList[currcode]
    let newSrc=`https://flagsapi.com/${countrycode}/flat/64.png`
    let img=Element.parentElement.querySelector("img");
    img.src=newSrc;
}

btn.addEventListener("click",async(evt)=>{
    evt.preventDefault()
    let amount=document.querySelector(".amount input")
    let amtval=amount.value
    // console.log(amtval)
    if (amtval ==""|| amtval < 1){
        amtval=1;
        amount.value="1"
    }
    
    // console.log(fromcurr.value,tocurr.value,amount.value)
    const URL = `https://v6.exchangerate-api.com/v6/a4fe376c9ed8dd001a8aeddb/latest/${fromcurr.value}`;
    let url=await fetch(URL)
    let format= await url.json()
    let final=format.conversion_rates[tocurr.value] * amount.value
    let r = final
    msg.innerText=`${amount.value} ${fromcurr.value} = ${r} ${tocurr.value}`
    // console.log(msg)

})


// async function currency(){
    
//     let url = "https://v6.exchangerate-api.com/v6/a4fe376c9ed8dd001a8aeddb/latest/USD";

//     let amount = 100;
//     let to = "INR";
//     let from = "USD";


//     let response = await fetch(url);

//     let data = await response.json();


//     let rate = data.conversion_rates[to];

//     // console.log(data);

// }

// currency();