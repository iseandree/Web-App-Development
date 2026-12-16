'use strict'
// Sum of Numbers Function
function sumOfAllNumbers(elements)
{
  let sum = 0;

  for(let element of elements)
  {
    sum += Number(element.innerText);
  }

  document.getElementById("sum").textContent = sum;
  return sum;
}

// SumOfAllNumbers Executed
let numbers = document.querySelectorAll(".number");
let sum = sumOfAllNumbers(numbers);
console.log(`The sum of the numbers is ${sum}`);

// WordCount Function
function wordCount(element)
{
  let text = element.innerText;
  let array = text.split(" ");
  let wordCount = document.createElement("p");
  wordCount.className = "results";

  wordCount.textContent = `${element.id} has a word count of ${array.length}`;
  element.append(wordCount);
}

// Word Counts Executed
let paragraphs = document.querySelectorAll(".word-count");
for(let element of paragraphs)
{
  wordCount(element);
}

// Check Spam Function
function checkSpam(element)
{
  let lowerStr = element.innerText.toLowerCase();
  let results = lowerStr.includes('viagra') || lowerStr.includes('xxx');

  let spamChecker = document.createElement("p");
  spamChecker.className = "spamChecker";
  spamChecker.textContent = `checked ${element.id} . Spam Results: ${results}`;
  element.after(spamChecker);
}

// Spam Check Executed
let emailElements = document.querySelectorAll(".emails");
for(let email of emailElements)
{
  checkSpam(email);
}

// Say Hello Function
function sayHello(name = "Guest")
{
  document.getElementById("welcome").textContent = `Hello, ${name}`;
}

// Say Hello Executed
let username = prompt("Tell me your name");
sayHello(username);