//  var arr=["spiderman","batman","hulk","iron man","dr starnge"];
//  var[hero1,hero2,...rest]=arr;
//  console.log(hero2);


// var arr=[10,20,30,40,50]
// var arr1=[1,2,3,4,5,6]
// var all=[...arr,...arr1]
// console.log(all[3])


function add(...arr){
    return arr.reduce((acc,i)=>acc+i);
}
console.log((add(5,6,7,8)))



var obj={
    firstName:"john",
    lastName:"doe",
    address:"hyd",
    lastName:"ch"
}
var newobj=JSON.parse(JSON.stringify(obj));
newobj.address="vskp";
console.log(newobj)
console.log(obj.lastName);



// var students=[
//     {name:"john",age:15},
//     {name:"jane",age:28},
//     {name:"gayathri",age:23}
// ];
// var adults=students.map(s=>{
//     return{
//         ...s,
//         isAdult:s.age>18
//     }
// })
// console.log(adults)
   