//var arr=[1,3,4,5,7,9]
//for(let i=0;i<arr.length;i++){
//  console.log(arr[i])
//}

  
//var arr=new Array();
//arr[0]=2;
//arr[1]=4;
//arr[2]=6;
//for (let i=0;i<arr.length;i++){
//    console.log(arr[i])
//}


var arr=[1,9,4,7,10,2,3,8,5]
//for(let i=0;i<arr.length;i++){
//    if(arr[i]%2==0){
 //       console.log(arr[i])
  //  }
//}

// var max=0
// for(let i=0;i<arr.length;i++){
//     if(arr[i]>max){
//         max=arr[i]
//     }
// }
// console.log("biggest number in array is" +max)


// var max=0
// for(let i=0;i<arr.length-1;i++){
//     for(let j=0;j<arr.length-1-i;j++){
//         if(arr[j]>arr[j+1]){
//             let temp=arr[j];
//             arr[j]=arr[j+1];
//             arr[j+1]=temp;
//         }
//     }
// }
// console.log(arr)


// var arr1=[1,2,3,4,5,"ram","sita"]
// var arr2=[...arr1]
// console.log(arr2)


var arr1=[1,2,3,4,"ram","sita"]
var [a,b,c,...rest]=arr1
console.log(a)
console.log(b)
console.log(c)
console.log(rest)


