// var num=12321;
// var sum=0;
// var temp=num;
// var rem=0;
// while(num>0){
//     rem=num%10;
//     sum=sum*10+rem;
//     num=parseInt(num/10);
// }
// console.log(sum==temp? "palindrome": "not a palindrome")


var num=143;
var sum=0;
var temp=num;
var digits=0;
var count=0;
while(temp>0){
    temp=parseInt(temp/10);
    count++;
}
temp=num;
while(temp>0){
    digits=temp%10;
    sum=sum+digits**count;
    temp=parseInt(temp/10);
}
console.log(sum===num? "armstrong" : "not a armstrong");
