//even no
for(let i=0;i<=10;i++){
    if(i%2==0){
        console.log(i)
    }
}

//leap year
for(let j=2000; j<=2026; j++){
    if(j%4==0 && j%100!==0 || j%400==0){
        console.log(j)
    }
}

//prime number
for (let num=2;num<=100;num++){
    let isprime=true;
    for(let k=2;k<num;k++){
        if(num%k==0){
            isprime=false
            break;
        }
    }
    if(isprime){
        console.log(num)
    }
}


// switch case
var res="apple";
switch(res){
    case "banana":
    case "mango":
    case "apple":
        console.log("fruit");
        break;
    case "carrot":
    case "potato":
        console.log("vegetable");
        break;
}