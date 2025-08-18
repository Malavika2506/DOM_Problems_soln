productName1 = "Monitor";
productPrice1 = "5000";


productName2 ="Keyboard";
productPrice2 = "500";

function printDetails(name, price){
    console.log(name  + " costs " + price);
}

printDetails(productName1, productPrice1);

product1 = {
    name:"Monitor",
    price: 5000, 
    printDetails(){
        console.log(this.name + " costs " + this.price);
    }
};

product2 = {
    name: "Keyboard",
    price: 1000,
    printDetails(){
        console.log(this.name + " costs " + this.price);
    }
};

console.log(product1.name);
console.log(product2["name"]);
product2.printDetails();

