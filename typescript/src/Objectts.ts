const chai = {
  name: "masala",
  price: 10,
  isHot: true,
};
//behind the scenes inference is happening here, typescript is inferring the type of chai object based on the properties and their values. so the type of chai object is inferred as {name:string, price:number, isHot:boolean}.

{
  name: string;
  isHot: boolean;
  price: number;
}
//typescript will always infer the type of object based on the properties and their values. so the type of chai object is inferred as {name:string, price:number, isHot:boolean}.


// Declaring the object types
let tea:{
    name: string;
    price: number;
    isHot: boolean;

}
tea = {
    name: "ginger",
    price: 15,
    isHot: true,
}
//if we try to assign a value to tea object which is not of the same type as declared, typescript will throw an error. for example if we try to assign a string value to price property, typescript will throw an error.
