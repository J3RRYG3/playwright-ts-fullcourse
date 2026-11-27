# TypeScript Quick Lessons

## Naming Conventions
- **Classes:** PascalCase (every word starts with a capital letter), e.g. `ClassName`.
- **Functions:** camelCase (the first word is lowercase and every following word starts with a capital letter), e.g. `getUser()`.
- **Variables:** camelCase, e.g. `userName`.
- **Constants:** UPPER_CASE (all capital letters, with words separated by underscores), e.g. `MAX_RETRIES`.

## Variables
- In JavaScript, variables are declared with `var`, `let` or `const`.
- In TypeScript, use only `let` or `const`.

To declare a variable with a type in TypeScript:

```ts
let name: string = "Joe";
let age: number = 12;
let isActive: boolean = true;
```

## Objects

```ts
let obj = { name: "Joe" };
```

## Arrays

```ts
let myArray: string[] = ["a", "b"];
let myNumbers: number[] = [1, 2, 3];
```

## Special Types
- `any` turns off type checking for a variable. It goes against the purpose of TypeScript, so avoid it.

```ts
let data: any = "hello";
```

## Comparison Operators
- `===` is strict equality: it compares both the value and the type.
- `==` is loose equality: it converts the types before comparing. For example, `"1" == 1` returns `true` even though one is a string and the other is a number. Avoid it.

## Union Types
- A union type lets a variable hold more than one type.

```ts
let x: string | number;
```

This means you can assign either type to the variable:

```ts
x = "Joe";
x = 30;
```

## Two Ways to Declare Arrays
TypeScript has two ways to declare arrays:

```ts
let numbers: number[] = [1, 2, 3, 4, 5];
let names: Array<string> = ["Joe", "Karla", "Bianca"];
```

## Tuples
- A tuple is a fixed-length array with a specific type at each position.

```ts
let user: [string, number] = ["Joe", 30];
```

## Enums
- An enum defines a list of named constants.

```ts
enum Direction {
  Up,
  Down,
  Left,
  Right,
}
```

## Object Types
- An object type defines the structure of an object: the name and type of each property.

```ts
let person: { name: string; age: number } = {
  name: "Joe",
  age: 30,
};
```
