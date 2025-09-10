# We have 3 type of condition 

# 1 Condition if - else 

# 🌟 JavaScript Conditions

---
Conditions in **JavaScript** allow you to make decisions in your code. They help your program choose different paths depending on certain situations. 🚦  

---


## 🔎 What are Conditions?
A **condition** is a test that results in either `true` or `false`.  
- If the condition is `true`, one block of code runs.  
- If it’s `false`, another block may run.  

```js
let age = 18;
if (age >= 18) {
  console.log("You are an adult.");
}
```


# Condition Ternary Operator

An alternative to the `if/else statement,` the ternary operator allows JavaScript
developers to write concise conditional statements. It is written as “?:” and takes
three operands; a logical condition, a value to return if true, and a value to return if
false.

The ternary operator is a simplified conditional operator
like     
`if / else.`

```js
conditio ? <expresion if true> : <expresion if false>
```

# Condition Switch case

The switch statement evaluates an expression, matching the expression's value
against a series of case clauses, and executes statements after the first case clause
with a matching value, until a break statement is encountered. The default clause of
a switch statement will be jumped to if no case matches the expression's value

- The switch expression is evaluated once.

- The value of the expression is compared with
the values of each case.

- If there is a match, the associated block of
code is executed.

- If there is no match, the default code block is
executed.

``` js
let treuTest = 15;
switch (10 + 5){
    case trueTest:
    console.log("10 + 5 is 15")
    // Output: 10+5 is 15
    break;
    case 20:
    console.log("10+5 is not 20")
    break;
    default:
    console.log("You are not in this level")
    break;
}