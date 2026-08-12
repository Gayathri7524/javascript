// for (let i=1;i<=5;i++){
//     let row=""
//     for(let j=i;j<=5;j++){
//         row+="*"
//     }
//     console.log(row);
//     }



// sum of number
// var num=12345;
// var sum=0;
// var digits=0;
// while(num!=0){
//     digits=num%10;
//     sum+=digits;
//     num=parseInt(num/10)
// }
// console.log("sum of digits is" +sum)

// do while
// let k=1
// do{
//     console.log(k)
//     k++;
// }
// while(k<=10)

// for(let i=1;i<=5;i++){
//     let row=""
//     for(let j=1;j<=i;j++){
//         row+=i+ ""
//     }
//     console.log(row);
// }

let rows=4;
for(let i=1;i<=rows;i++){
    let pattern="";
    for(let j=1; j<=rows-i ;j++){
        pattern+=" ";
    }
    for(let k=1;k<=(2*i-1);k++){
        pattern+="*";
    }
    console.log(pattern);
}



function name() {
    console.log('hello world')
}
name(); 



let weekend=6;
if(weekend===6 || weekend===7){
    console.log("It's the weekend!");
} else {
    console.log("It's not the weekend.");
}


var num=5;
if(num>0){
    console.log("positive number")
} else if(num<0){
    console.log("negative number")
}