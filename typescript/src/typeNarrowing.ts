function getChai(kind: string | number) {
  if (typeof kind === "string") {
    console.log(`Chai is ${kind}`);
  }
  return `Chai is ${kind}`;
}
//truthiness narrowing
function serveChai(msg?: string) {
  if (msg) {
    return `Serving ${msg}`;
  }
  return "Serving Chai";
}
//exhaustiveness checking

function orderChai(size: "small" | "medium" | "large" | number) {
  if (size === "small") {
    return "Ordering small chai";
  }
  if (size === "medium" || size === "large") {
    return "Ordering medium chai";
  }

  return `Ordering custom size chai #${size}`;
}

class kulhadChai {
  serve() {
    return "Serving kulhad chai";
  }
}

class glassChai {
  serve() {
    return "Serving glass chai";
  }
}

function serve(chai: kulhadChai | glassChai) {
  if (chai instanceof kulhadChai) {
    return chai.serve();
  }
  return chai.serve();
}

type chaiOrder = {
  type: string;
  sugar: number;
};

function isChaiOrder(obj: any): obj is chaiOrder {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.type === "string" &&
    typeof obj.sugar === "number"
  );
}

function serveChaiOrder(order: chaiOrder | string) {
  if (isChaiOrder(order)) {
    return `Serving ${order.type} chai with ${order.sugar} sugar`;
  }
    return `Serving ${order} chai`;
}

type MasalaChai = {
  type: "masala";
  spices: number;
};
type GingerChai = {
  type: "ginger";
  amount: number;
 };  
 type ElaichiChai = {
  type: "elaichi";
  aroma: number;
};

type Chai = MasalaChai | GingerChai | ElaichiChai;

function serveChaiType(chai: Chai) {
    switch (chai.type) {
        case "masala":
            return `Serving masala chai with ${chai.spices} spices`;
        case "ginger":
            return `Serving ginger chai with ${chai.amount} amount`;


        case "elaichi":
            return `Serving elaichi chai with ${chai.aroma} aroma`;

        default:
            const _exhaustiveCheck: never = chai;
            return _exhaustiveCheck;
    }   
}

//to check the specific value in the object
function brewChai(order:MasalaChai | GingerChai | ElaichiChai) {
    if("spices" in order) {
        return `Brewing masala chai with ${order.spices} spices`;
    }
}

function isStringArray(arr:unknown): arr is string[] {
    return Array.isArray(arr) && arr.every(item => typeof item === "string");
}



