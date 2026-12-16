"use strict"
// Constants
const colorBox = document.getElementById("color-box");
const colorCode = document.getElementById("color-code");

const redControl = document.getElementById("red-control");
const greenControl = document.getElementById("green-control");
const blueControl = document.getElementById("blue-control");

// The updateColorValue() will be called when the slider value is changed
function updateColorValue()
{
  let colors = [redControl.value, greenControl.value, blueControl.value];
  let colorValue = `rgb(${colors.join(',')})`;
  changeColor(colorValue);
}

// The changeColor(colorValue) sets the background Color style and inner Text, based on the color value it was given
function changeColor(colorValue)
{
  colorBox.style.backgroundColor = colorValue;
  colorCode.innerText = colorValue;
}