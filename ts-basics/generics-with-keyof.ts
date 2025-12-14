function pluck<DataType, KeyType extends keyof DataType>
(items: DataType[],key: KeyType
): DataType[KeyType][] {
  return items.map(item => item[key]);
}

const dogs = [
  {name: "Mimi", age: 12},
  {name: "Nana", age: 7},
];

console.log(pluck(dogs, "name"));
console.log(pluck(dogs, "age"));

interface BaseEvent {
  time: number;
  user: string;
}

interface EventMap {
  addToCart: BaseEvent & { quantity: number; product: string; };
  checkout: BaseEvent;
}

function sendEvent<Name extends keyof EventMap>(name: string, data: EventMap[Name]) : void {
  console.log([name, data]);
}

sendEvent("addToCart", { time: 10, user: "John", quantity: 2, product: "Laptop" });
sendEvent("checkout", { time: 10, user: "Bob" });