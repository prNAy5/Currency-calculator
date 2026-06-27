// function pranay(getid,getdata){
    
//     setTimeout(()=>{
//         console.log("my id is ",getid)
//         if (getdata){
//             getdata()
//         }
//     },2000)

// }
// pranay(1,()=>{
//     console.log("getting data 2...........")
//     pranay(2,()=>{
//         console.log("getting data 3..........")
//         pranay(3,()=>{
//             console.log("getting data 4..........")
//             pranay(4,()=>{
        
//     })
        
//     })
//     })
// })

// function data(getid,getnext){
//     return romise = new Promise((resolve,reject)=>{
        
//         setTimeout(()=>{
//             console.log("data=", getid)
//             if(getid){
//                 resolve("=123")
//             }
//             else{
//                 reject("err")
//             }
            
//         },2000)
//     })
// }
// function asyn(getval){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data1",getval)
//             resolve("124")
//         },2000)
// })
// }
// function asyn2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data2")
//             resolve("231")
//         },2000)
// })
// }

//promise chaining
// asyn(1).then((res)=>{
//     console.log("data 1 got",res)
//     asyn(2).then((res)=>{
//         console.log("data 2 is",res)
//     })
//     .then((res)=>{
//         return asyn(3)
//     })
//     .then((res)=>{
//         return asyn(4)
//     })
//     .then((res)=>{
//         return asyn(5)
//     })
//     .then((res)=>{
//         return asyn(6)
//     })
//     .then((res)=>{
//         console.log("success")
//     })
// })

// const pranay=()=>{
//     return new Promise((resolve,reject)=>{
//         // setTimeout(()=>{
            
//         //     resolve("123")
//         // },2000)
//         console.log("got data")
//         reject("2312131kkkkk")
//     })
// }
// let use=pranay()
// use.then((res)=>{
//     console.log("promise fulfilled",res)
// })
// use.catch((err)=>{
//     console.log("promise not ",err)
// })



// function pranay(getid){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",getid)
//             resolve("success")
//         },2000)
//     })
        
// }
// (async ()=>{
//     await pranay(1);
//     await pranay(2);
//     await pranay(3);
//     await pranay(4);
//     await pranay(5);
// })();
    




// let pranay1=document.querySelector(".pranay")
// let button=document.querySelector("#btn")
// const apt="https://api.thecatapi.com/v1/images/search?limit=10&breed_ids=beng&api_key=REPLACE_ME"

// const getfacts = async () => {
//     // 1. Fetch the data from the API first
//     let pranay = await fetch(apt);
//     let s = await pranay.json();
//     console.log(s)
//     pranay1.src = s[0].url; 
// };


// 4. Run the function
// getfacts();
///promise chain
// function getfacts(){
//     fetch(apt).then((responce)=>{
//         return responce.json()
//     }).then((data)=>{
//         console.log(data[0])
//         pranay1.src=data[0].url
//     })
// }
// button.addEventListener("click",()=>{
//     getfacts()})



