# 🧠 JavaScript Function Types — Declaration, Expression, IIFE

JavaScript offers multiple ways to define functions, each with its own behavior and use case. Understanding these helps you write cleaner, more modular code.

---

## 1️⃣ Function Declaration

A classic way to define reusable logic. Hoisted to the top of its scope, so it can be called before it's defined.

### 📘 Syntax

```js
function greet(name) {
  return `👋 Hello, ${name}!`;
}

```
# 🧠 JavaScript Function Types — Declaration, Expression, IIFE

JavaScript offers multiple ways to define functions, each with its own behavior and use case. Understanding these helps you write cleaner, more modular code.

---

## 1️⃣ Function Declaration

A classic way to define reusable logic. Hoisted to the top of its scope, so it can be called before it's defined.

## 2️⃣Function Expressio
#### Assigned to a variable. Not hoisted, so must be defined before use

### 📘 Syntax

```js
function greet(name) {
  return `👋 Hello, ${name}!`;
}
```
## IIFE — Immediately Invoked Function Expression
#### Executes immediately after it's defined. Great for isolating logic or creating private scopes.

```js
(function() {
  console.log("🚀 IIFE executed!");
})();
```