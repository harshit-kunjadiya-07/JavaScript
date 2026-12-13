 <div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:0D1117,45:F7DF1E,100:F97316&height=200&section=header&text=JAVASCRIPT&fontSize=52&fontColor=FFFFFF&animation=fadeIn&fontAlignY=38&desc=Learn%20%7C%20Practice%20%7C%20Build%20%7C%20Improve&descSize=16&descAlignY=60" />

# ⚡ JavaScript

### The Language of the Modern Web

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=17&pause=1000&color=F7DF1E&center=true&vCenter=true&width=550&lines=Make+Websites+Interactive;Learn+Modern+JavaScript;Explore+DOM+%26+APIs;Build+Real+World+Applications" />

<p>
<img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
<img src="https://img.shields.io/badge/ECMAScript-Modern-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E" />
<img src="https://img.shields.io/badge/Node.js-Runtime-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
<img src="https://img.shields.io/badge/Web-Development-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white" />
</p>

<p>
<img src="https://img.shields.io/badge/Language-JavaScript-yellow?style=flat-square" />
<img src="https://img.shields.io/badge/Level-Beginner%20to%20Advanced-blue?style=flat-square" />
<img src="https://img.shields.io/badge/Focus-Frontend%20%26%20Backend-success?style=flat-square" />
</p>

</div>

---

## 📌 1. What is JavaScript?

**JavaScript (JS)** is a powerful, high-level programming language used to make websites interactive and dynamic.

It allows developers to create interactive web pages, handle user actions, update content, communicate with servers, and build complete applications.

### Web Technologies

| Technology | Purpose |
|---|---|
| HTML | Structure |
| CSS | Design and Styling |
| JavaScript | Logic and Interaction |

### Where is JavaScript Used?

- 🌐 Websites
- 💻 Web Applications
- ⚙️ Backend Development
- 🔌 APIs and Server Communication
- 📱 Mobile Applications
- 🖥️ Desktop Applications
- 🎮 Games and Interactive Experiences

---

## 🕒 2. History of JavaScript

| Year | Development |
|---|---|
| 1995 | Created by Brendan Eich |
| 1997 | Standardized as ECMAScript |
| 2009 | Node.js introduced JavaScript outside browsers |
| 2015 | ES6 introduced major modern JavaScript features |

---

## 🧠 3. JavaScript Fundamentals

### 3.1 Variables

Variables store data that can be used throughout a program.

```javascript
let name = "Alex";
const age = 20;
var city = "India";

console.log(name);
console.log(age);
console.log(city);
```

**Variable Keywords:**

- `var` – Function-scoped variable.
- `let` – Block-scoped variable that can be reassigned.
- `const` – Block-scoped variable that cannot be reassigned.

### 3.2 Data Types

JavaScript has different data types for storing information.

| Data Type | Example |
|---|---|
| String | `"Hello"` |
| Number | `100` |
| Boolean | `true` |
| Undefined | `undefined` |
| Null | `null` |
| Object | `{name: "Alex"}` |
| Array | `["Apple", "Mango"]` |
| BigInt | `123456789n` |
| Symbol | `Symbol("id")` |

### 3.3 Conditions

Conditions execute different blocks of code depending on whether a condition is true or false.

```javascript
let age = 20;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Not Adult");
}
```

**Other Conditional Statements:**

- `if`
- `else`
- `else if`
- `switch`
- Ternary Operator

### 3.4 Loops

Loops execute a block of code repeatedly.

**For Loop**

```javascript
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

**While Loop**

```javascript
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}
```

**For...of Loop**

```javascript
let fruits = ["Apple", "Mango", "Orange"];

for (let fruit of fruits) {
    console.log(fruit);
}
```

### 3.5 Functions

Functions are reusable blocks of code that perform specific tasks.

```javascript
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));
```

**Output:**

```text
30
```

---

## 📦 4. Arrays & Objects

### 4.1 Arrays

An array stores multiple values inside a single variable.

```javascript
let fruits = ["Apple", "Mango", "Orange"];

console.log(fruits[0]);
```

**Common Array Methods:**

| Method | Purpose |
|---|---|
| `push()` | Add an element at the end |
| `pop()` | Remove the last element |
| `shift()` | Remove the first element |
| `unshift()` | Add an element at the beginning |
| `map()` | Create a transformed array |
| `filter()` | Filter array elements |
| `find()` | Find the first matching element |
| `forEach()` | Execute a function for each element |
| `reduce()` | Reduce values to a single result |

### 4.2 Objects

Objects store data in key-value pairs.

```javascript
let user = {
    name: "Alex",
    age: 20,
    city: "India"
};

console.log(user.name);
console.log(user.age);
```

**Object Properties:**

- Keys
- Values
- Methods
- Nested Objects

---

## 🌐 5. DOM & Events

The **Document Object Model (DOM)** allows JavaScript to access and change HTML elements dynamically.

### DOM Manipulation

```javascript
let title = document.getElementById("title");

title.textContent = "Hello JavaScript";
```

### Selecting HTML Elements

```javascript
document.getElementById("title");

document.getElementsByClassName("box");

document.getElementsByTagName("p");

document.querySelector(".container");

document.querySelectorAll(".item");
```

### Events

Events allow JavaScript to respond to user actions.

```javascript
button.addEventListener("click", function () {
    alert("Button Clicked!");
});
```

**Common JavaScript Events:**

- `click`
- `dblclick`
- `mouseover`
- `mouseout`
- `keydown`
- `keyup`
- `submit`
- `change`
- `input`
- `load`

---

## 🚀 6. Modern JavaScript (ES6+)

Modern JavaScript provides powerful features that make code cleaner and easier to maintain.

### Important Features

- `let` and `const`
- Arrow Functions
- Template Literals
- Destructuring
- Spread Operator
- Rest Parameters
- Classes
- Modules
- Promises
- Async / Await

### 6.1 Arrow Functions

```javascript
const add = (a, b) => a + b;

console.log(add(10, 20));
```

### 6.2 Template Literals

```javascript
let name = "Alex";

console.log(`Hello ${name}`);
```

### 6.3 Destructuring

```javascript
let user = {
    name: "Alex",
    age: 20
};

let { name, age } = user;

console.log(name);
console.log(age);
```

### 6.4 Spread Operator

```javascript
let first = [1, 2, 3];

let second = [...first, 4, 5];

console.log(second);
```

### 6.5 Classes

```javascript
class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    showDetails() {
        console.log(this.name, this.age);
    }
}

let student = new Student("Alex", 20);

student.showDetails();
```

---

## 🔌 7. API & Asynchronous JavaScript

Asynchronous JavaScript allows programs to perform operations such as fetching data without blocking the main execution flow.

### 7.1 Fetch API

The Fetch API is used to request data from external servers.

```javascript
fetch("https://example.com/data")
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.log(error));
```

### 7.2 Promises

A Promise represents the eventual completion or failure of an asynchronous operation.

```javascript
let promise = new Promise((resolve, reject) => {
    resolve("Data Loaded Successfully");
});

promise.then(result => {
    console.log(result);
});
```

### 7.3 Async / Await

Async and Await provide a cleaner way to write asynchronous code.

```javascript
async function getData() {
    try {
        const response = await fetch("https://example.com/data");

        const data = await response.json();

        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

getData();
```

---

## 🟢 8. Node.js

**Node.js** is a JavaScript runtime that allows developers to execute JavaScript outside a web browser.

### Where is Node.js Used?

- Backend Development
- Web Servers
- REST APIs
- Real-Time Applications
- Automation
- Command-Line Tools

### JavaScript vs Node.js

| JavaScript in Browser | Node.js |
|---|---|
| Runs in a browser | Runs outside the browser |
| Works with the DOM | Provides server-side capabilities |
| Handles browser events | Handles server operations |
| Uses browser APIs | Uses Node.js APIs |

---

## 🗺️ 9. JavaScript Learning Roadmap

Follow this roadmap to build your JavaScript knowledge step by step.

```text
       JavaScript Basics
               |
               ↓
    Variables & Data Types
               |
               ↓
       Conditions & Loops
               |
               ↓
           Functions
               |
               ↓
       Arrays & Objects
               |
               ↓
          DOM & Events
               |
               ↓
            ES6+
               |
               ↓
      Async JS & Promises
               |
               ↓
          Fetch API
               |
               ↓
            Projects
               |
               ↓
       React.js / Node.js
```

---

## 💡 10. Beginner JavaScript Projects

Practice your JavaScript skills by building these projects.

| No. | Project | Concepts |
|---|---|---|
| 01 | Calculator | Functions and Events |
| 02 | Digital Clock | Date and Time |
| 03 | To-Do List | DOM and Arrays |
| 04 | Quiz Application | Conditions and Events |
| 05 | Weather App | Fetch API |
| 06 | Image Slider | DOM and Events |
| 07 | Form Validation | Conditions and Regex |
| 08 | Expense Tracker | Arrays and Objects |

---

## ✅ 11. JavaScript Best Practices

- Use meaningful variable and function names.
- Prefer `const` and `let` instead of `var`.
- Keep your code simple and readable.
- Use functions to avoid repeated code.
- Handle errors with `try...catch`.
- Use strict equality (`===`) when appropriate.
- Practice JavaScript with real projects.
- Understand fundamentals before learning frameworks.
- Write clean and maintainable code.

---

## 📚 12. Learning Resources

Useful resources to improve your JavaScript knowledge:

- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [JavaScript.info](https://javascript.info/)
- [W3Schools JavaScript](https://www.w3schools.com/js/)
- [ECMAScript Documentation](https://tc39.es/ecma262/)

---

## 👨‍💻 About Me

<div align="center">

### Harshit Kunjadiya

**Frontend Developer | JavaScript Learner**

<a href="https://github.com/harshit-kunjadiya-07">
<img src="https://img.shields.io/badge/GitHub-Follow_Me-181717?style=for-the-badge&logo=github&logoColor=white" />
</a>

---

### ⚡ Learn • Practice • Build • Improve

**JavaScript makes the web interactive.**

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:0D1117,50:F97316,100:F7DF1E&height=120&section=footer" />

</div>

