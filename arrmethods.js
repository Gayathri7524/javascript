//var arr=[10,30,40,53,80,77,33,55,20]
// arr.push(50)
// arr.pop()
// arr.shift()
// arr.unshift(5)

//arr.splice(1,2)

// var sub=arr.slice(1,4)
// console.log(sub)

//delete arr[1]

// var pos=arr.indexOf(20)
// var pos=arr.lastIndexOf(20)
// console.log(pos)

//arr.sort((a,b)=>a-b)
//arr.sort((a,b)=>b-a)

//arr.reverse()

//var array1=["ram","sita","radha","krishna"]
// console.log(array1.join("-"))


// var array2=arr.concat(array1)
// console.log(array2)


// arr.forEach((num)=>{
//     console.log(num)
// })


// var square=arr.map((num)=>num*num)
// console.log(square)


// var sum=arr.reduce((total,num)=>total+num,0)
// console.log(sum)

// var a=arr.find(num=>num>30)
// console.log(a)

//console.log(arr.findIndex(num=>num==50))


//console.log(arr.every(num=>num%2==0))


// var even=arr.filter(num=>num%2==0)
// console.log(even)


//console.log(arr.some(num=>num%2==0))

//var sum=arr.filter(num=>num%2==0).reduce((acc,num)=>acc+num);

// var brr=arr.filter((i,ind)=>{
//     if(i>30)
//          return ind;
// })
//  console.log(brr)


//console.log(sum)

// var brr=arr.map((i,ind)=>i>30 ? i : -1).filter(i=>i!=-1)
// console.log(brr)

// var brr=arr.filter(i=>i>30)
// console.log(brr)


var arr1=[7,2,3,2,1,3,1,3,5,6,4]
var obj={};
arr1.forEach(i=>{
    obj[i]=(obj[i] || 0)+1;
})
console.log(obj)