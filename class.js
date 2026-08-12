// class mobile{
//     constructor(mobileName,mobilePrice,mobileCompany){
//         this.mobileName=mobileName;
//         this.mobilePrice=mobilePrice;
//         this.mobileCompany=mobileCompany;
//     }
//     dispalyDetails(){
//         console.log(`${this.mobileCompany} ${this.mobileName} starting from ${this.mobilePrice}`)
//     }

// }
// var m1=new mobile("13R",35000,"oneplus");
// m1.dispalyDetails();




class person{
    constructor(firstName,lastName){
        this.firstName=firstName;
        this.lastName=lastName;
    }
    fullName(){
      //console.log(`${this.firstName} ${this.lastName}`);
      return `${this.firstName} ${this.lastName}`;
      //console.log("hello world")
    }
}
    class teacher extends person{
    // fullName(){
    //     super.fullName();
    //     console.log("from Teacher");
    // }
    constructor(firstName,lastName,domain,address){
        super(firstName,lastName)
        this.domain=domain
        this.address=address
    }
    details(){
        console.log(`${super.fullName()} from ${this.address} and she can teach ${this.domain}`);

    }
    }

var t1=new teacher("Gayathri","p","java","hyd");
t1.details();