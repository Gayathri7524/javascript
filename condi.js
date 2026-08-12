//if-else
let num=7;
if(num % 2==0){
    console.log("even number")
}
else{
    console.log("odd number")
}

//nested if
var a=10;
var b=120;
var c=30;
if(a>b){
    if(a>c){
        console.log("a is bigger");
    }
    else{
        console.log("c is bigger")
    }
    }
    else{
        if(b>c){
            console.log("b is bigger")
        }
        else{
            console.log("c is bigger")
        }
    }


// if-else ladder
var day=5;
if(day==0){
    console.log("sunday")
}
else if(day==1){
    console.log("monday")
}
else if (day==2){
    console.log("wednesday")
}
else{
    console.log("not found")
}

// switch
let week=4;
switch(week){
    case 0:console.log("sunday")
    break;
    case 1:console.log("monday")
    break;
    case 2:console.log("tuesday")
    break;
    case 3:console.log("wednesday")
    break;
    case 4:console.log("thursday")
    break;
    case 5:console.log("friday")
    break;
    case 6:console.log("saturday")
    break;
    default:console.log("not found")
}