// function mobile(mobileName,mobileProcessor,mobilePrice,mobileModel){
//     this.mobileName=mobileName;
//     this.mobileProcessor=mobileProcessor;
//     this.mobilePrice=mobilePrice;
//     this.mobileModel=mobileModel;
// }
//  var m1=new mobile("oneplus","snapdragon",25000,"oneplus 9");
//  var m2=new mobile("redmi","snapdragon",17000,"redmi note10");
//  var m3=new mobile("samsung","exynos",15000,"samsung s21");
//  var m4=new mobile("realme","snapdragon",23000,"realme 8");

//  var allphones=[m1,m2,m3,m4];
//  var result=allphones.filter((m) => m.mobilePrice > 20000);
//  for(let m of result){
//    console.log("................")
//         for(let k in m){
//     console.log(k +":"+ m[k])
//  }
//    }


// var mobile=new Object();
// mobile.model='13r';
// mobile.company='oneplus';
// mobile.price=25000;
// console.log(mobile);



// var person={
//     firstName:"gayathri",
//     lastName:"priya darshini",
//     age:22
// }
// console.log(person["lastName"])



var person={
    firstName:"Gayathri",
    lastName:"Priya darshini",
    fullName:function(city,area){
        return this.firstName+" "+this.lastName+" " + "from" +" " +city+" "+ area ;
    }
}
var p2={
    firstName:"johny",
    lastName:"pk",
    age:28
}
console.log(person.fullName("hyd","suraram"));
console.log(person.fullName.call(p2,"vizag","mvp colony"));
console.log(person.fullName.apply(p2,["mvp colony","vizag"]))

var p2name=person.fullName.bind(p2,"mvp colony","chennai")
console.log(p2name())