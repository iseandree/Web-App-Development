"use strict";
//Problem 1
var simpleArray = [9,12,16,22,30];
let answer1 = document.getElementById("answer1");
answer1.innerText = simpleArray;

//Problem 2
let textBox2 = document.getElementById("problem2").innerText;

var firstWord = textBox2.slice(0, 4);
var secondWord = textBox2.slice(5, 8);
var thirdWord = textBox2.slice(9, 12);
var fourthWord = "JavaScript";
var sentenceArray = [firstWord, secondWord, thirdWord, fourthWord];

let answer2 = document.getElementById("answer2");
answer2.innerText = sentenceArray;

//Problem 3
var value0 = simpleArray[0];
var value1 = simpleArray[1];
sentenceArray.push(value0, value1);

let answer3 = document.getElementById("answer3");
answer3.innerText = sentenceArray;

//Problem 4
var mathArray = [17, 68, 49, 128, 236];
let summated = mathArray[0] + mathArray[1] + mathArray[2] + mathArray[3] + mathArray[4];

let answer4 = document.getElementById("answer4");
answer4.innerText = summated;

//Problem 5
var animalsArray = ['Lions', 'Tigers', 'Bears'];

let answer5Element1 = document.getElementById("answer5-element1");
let answer5Element2 = document.getElementById("answer5-element2");
let answer5Element3 = document.getElementById("answer5-element3");
answer5Element1.innerText = animalsArray[0];
answer5Element2.innerText = animalsArray[1];
answer5Element3.innerText = animalsArray[2];

//Problem 6
let textBox6 = document.getElementById("problem6");
let fullText = textBox6.innerText;
var wordArray = fullText.split(" ");

let answer6 = document.getElementById("answer6");
answer6.innerText = wordArray.length;

//Problem 7
var elementArray = document.getElementsByClassName("problem-7");
console.log(elementArray.length);
for(let i = 0; i < elementArray.length; i++)
{
  elementArray[i].style.backgroundColor = "rgb(204, 31, 204)";
  elementArray[i].style.color = "white";
}
