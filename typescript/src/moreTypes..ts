let response:any="32";

let numericLength:number=(response as string).length;
// The above line uses type assertion to treat 'response' as a string and get its length.
//paranthesis are optional in type assertions, so the following line is also valid:

 type Book={
    name:string;
 }
 let bookString='{"name":"The Great Gatsby"}';

 //the problem comes here if i try to create the book object from the string, because the type of bookString is string and not Book, so we need to use type assertion to tell typescript that the bookString is of type Book.
 let book:Book=JSON.parse(bookString) as Book;

 //if the data is in the local storage, then we can use the following code to get the data from the local storage and parse it to the Book type.
console.log(book);

const inputElement=document.querySelector('input[type="text"]') as HTMLInputElement;
//handling the type assertion explicitly
let value:any;
value="hello";
value=[1,2,3]
value=2.7
value.upperCase() // this will throw an error because value is of type any and it can be anything, so typescript cannot guarantee that value has the method upperCase().

let newValue:any;
newValue="hello";
newValue=[1,2,3]
newValue=2.7
newValue.upperCase() 
if(typeof newValue==="string"){
    newValue.toUpperCase() // this will not throw an error because we have checked the type of newValue and it is a string, so typescript can guarantee that newValue has the method toUpperCase().
}

// in the case of the try catch block, the error variable is of type any, so we can use type assertion to tell typescript that the error variable is of type Error.

try{

}catch(error:any){

    //instead of using type assertion, we can also use the instanceof operator to check if the error variable is an instance of the Error class, and then we can access the message property.
    if(error instanceof Error){
        console.log(error.message)
    }   
      console.log((error as Error).message) // this will not throw an error because we have used type assertion to tell typescript that the error variable is of type Error, so typescript can guarantee that error has the property message.

}

const data:unknown="hello";
// the unknown type is a type-safe counterpart of any. It means that the variable can be of any type, but we cannot access any properties or methods on it without first asserting its type.
const dataLength=(data as string).length; // this will not throw an error because we have used type assertion to tell typescript that the data variable is of type string, so typescript can guarantee that data has the property length .

//Never Keyword
type role= "admin" | "user" | "guest";
function checkRole(role:role){
    if(role==="admin"){
        console.log("You are an admin");
        return;
    }
    if(role==="user"){
        console.log("You are a user");
        return;
    }
    if(role==="guest"){
        console.log("You are a guest");
        return;
    }
    role;// this will become the never because this case never handled in the given scenario, so typescript will throw an error if we try to assign any value to the role variable after the if statements, because it will never be reached.
}
function neverReturn():never{   
    while(true){
        console.log("This function will never return");
    }
}
