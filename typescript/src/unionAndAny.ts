let sub: number | string | boolean = "1234M";
// | indicates that the variable can be of multiple types, in this case, number, string, or boolean.that is called a union type.

let apiRequestMode: "pending" | "success" | "error" = "pending";
apiRequestMode = "success"; // will change from pending to success, but cannot be assigned to any other value except the three defined values.

let airlineSeat: "aisle" | "window" | "middle" = "window";

airlineSeat = "aisle";

const orders = ["12", "34", "56", "78", "90"];
let currentOrder: string| undefined = undefined;

for (let order of orders) {
  if (order === "56") {
    currentOrder = order;
    break;
}
currentOrder = "No order found";
}

console.log(`Current Order: ${currentOrder}`);