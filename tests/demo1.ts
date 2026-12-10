import { expect, Locator, Page } from "@playwright/test";
let msg1: string = "Hello";
//msg1 = 2; // error
msg1 = "Hi";
console.log(msg1)
let age1: number = 20;
console.log(age1)
let isActive: boolean = true;
console.log(isActive)

let numbers: number[] = [1, 2, 3];
console.log(numbers);

let data: any = "Hi Hello";
data = 42; // valid

// function

function add(a: number, b: number): number {
    return a + b;

}
add(3,4);

// Objects

// interface User{
//     name:string;
//     age:number;
//     location:string;
// }
// let user:User = 
// {
//     name: "Umesh",
//     age: 23,
//     location:"Delhi"
// }
// user.location = " Bangalore";

type employee = {
    name:string;
    age:number;
}

let employee:employee = 
{
    name: "Umesh",
    age: 23,
} as const;


// let user:{name:string, age:number, location:string} = 
// {
//     name: "Umesh",
//     age: 23,
//     location:"Delhi"
// }
// user.location = "Hyderabad"; 

// class

class MyCartPage{

    page: Page;
    cartItems:Locator;
    constructor(page:any){
        this.page = page;
        this.cartItems = page.locator("div li");
    }
    async verifyAndCheckOutItem(product:any){
        await this.cartItems.first().waitFor();
        const bool = await this.page.locator(`h3:has-text("${product}")`).isVisible();
        expect(bool).toBeTruthy();
        await this.page.locator("button:has-text('Checkout')").click();
    }
}
module.exports = {MyCartPage};

