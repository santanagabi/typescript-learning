interface Coordinate {
  x: number;
  y: number;
}

// function parseCordinateFromObject(obj: Coordinate): Coordinate {
//   return {
//     ...obj,
//   }
// }

// function parseCordinateFromNumbers(x: number, y: number): Coordinate {
//   return {
//     x,
//     y,
//   }
// }

function parseCoordinate(str: string) : Coordinate;
function parseCoordinate(x: number, y: number) : Coordinate;
// unknown type can be anything
function parseCoordinate(arg1: unknown, arg2?: unknown) : Coordinate {
  let coord: Coordinate = {
    x: 0,
    y: 0,
  }

  if (typeof arg1 === "object") {
    coord = {
      // using "as" to cast the type
      ...arg1 as Coordinate,
    }
  }  else if (typeof arg1 === "string") {
    (arg1 as string).split(",").forEach(str => {
      const [key, value] = str.split(":");
      coord[key as "x" | "y"] = parseInt(value ?? "0", 10);
    })
  }  
  else {
    coord = {
      x: arg1 as number,
      y: arg2 as number,
    }
  }

  return coord;
}

console.log(parseCoordinate(10, 20));
// console.log(parseCoordinate({x: 22, y: 35}));
console.log(parseCoordinate("x:22,y:35"));