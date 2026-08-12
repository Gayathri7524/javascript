var str='welcome to the world of programming';
var newstr=str.slice(2,10)
var newstr1=str.substr(2,10)
var newstr2=str.replace('welcome','hello')
var str3=str.split(' ')
var str4="hello"
if(str4==str4.split('').reverse().join('')){
    console.log("It is a palindrome")
}
else{
    console.log("It is not a palindrome")
}
for(let i=0;i<=100;i++){
    console.log(i.toString().padStart(3,'0'));
}
console.log(newstr)
console.log(newstr1)
console.log(newstr2)
console.log(str3)
console.log(str.search("programming"))
