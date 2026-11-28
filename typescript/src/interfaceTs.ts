type orderChai = {
  type: string;
  sugar: number;
  strong: boolean;
};
function makeChai(order: orderChai) {
  return `Making ${order.type} chai with ${order.sugar} sugar and strong is ${order.strong}`;
}
function serveChaiOrder(order: orderChai) {
  return `Serving ${order.type} chai`;
}
//  type TeaRecipe={
//     water:number;
//     milk:number;
//  }
//  class malsalaChai implements TeaRecipe{
//     water=100;
//     milk=50;
//  }
//Masala chai incorrectly implements the TeaRecipe interface because it does not have the water and milk properties. It should have the water and milk properties to correctly implement the TeaRecipe interface.
//  type cupsize="small" | "medium" | "large";

//  class chaiCup implements cupsize{

//  }
//A class can only implement an interface, not a type. So the above code will throw an error because cupsize is a type and not an interface. To fix this, we can change the type to an interface and then implement it in the class.

interface TeaRecipe {
  water: number;
  milk: number;
}
class malsalaChai implements TeaRecipe {
  water = 100;
  milk = 50;
}
interface cupsize {
  size: "small" | "medium" | "large";
}   
class chaiCup implements cupsize {
  size: "small" | "medium" | "large" = "medium";
  
}

//union
type cupsizeUnion = "small" | "medium" | "large";
function serveChaiCup(size: cupsizeUnion) {
  return `Serving ${size} chai cup`;
}

//intersection
type baseChai={
    teaLeavs:number;
}
type extra={
    masala:number;
}
type masalaChai=baseChai & extra;

const cup:masalaChai={
    teaLeavs:10,
    masala:5,
}
//Optional properties
type chaiOrder={
    type:string;
    sugar?:number; // sugar is an optional property
}
const order:chaiOrder={
    type:"masala",
    // sugar is not required here because it is an optional property
}   
const order2:chaiOrder={
    type:"ginger",
    sugar:2 // sugar is required here because it is provided
}
//Readonly properties
type chaiRecipe={
    readonly teaLeavs:number; // teaLeavs is a readonly property    
}
const recipe:chaiRecipe={
    teaLeavs:10
}
// recipe.teaLeavs=20; // this will throw an error because teaLeavs is a readonly property and cannot be modified.
const recipe2:chaiRecipe={
    teaLeavs:20
}
// recipe2.teaLeavs=30; // this will throw an error because teaLeavs is a readonly property and cannot be modified. 