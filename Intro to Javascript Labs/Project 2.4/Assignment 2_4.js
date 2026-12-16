"use strict";
// Creating the About Our Company Content
let section = document.getElementById("about");
let about = document.createElement("h2");
about.innerText = "About Our Company";
section.append(about);

// Creating the Company Mission Statement
let aboutParagraph = document.createElement("p");
aboutParagraph.classList.add("lead");
aboutParagraph.innerText = "Our mission is to meet the needs of our customers by developing the latest web technology";
section.append(aboutParagraph);
let aboutParagraph2 = document.createElement("p");
aboutParagraph2.innerText = "We believe that great businesses are powered by great people. And to be a great business, you need to create and manage an engaged workforce. So we make workforce solutions that are purpose-built for your industry and all your employees.";
section.append(aboutParagraph2);

// Creating the Company Leadership Content
let leadershipSection = document.getElementById("leadership");
let leadershipHeading = document.createElement("h2");
leadershipHeading.innerText = "Company Leadership";
leadershipSection.prepend(leadershipHeading);

// Creating the Get Started With Us Hyperlink
let startButton = document.createElement("div");
startButton.classList.add("start-button");
startButton.innerText = " Get Started Working With Us";
document.getElementById("link").append(startButton);

// Creating the Divider Elements
let topDivider = document.createElement("div");
let bottomDivider = document.createElement("div");
topDivider.style.cssText = "height: 25px; background-color:rgb(9,169,203); margin: 5px;" ;
bottomDivider.style.cssText = "height: 25px; background-color:rgb(9,169,203); margin: 5px;";
section.before(topDivider);
section.after(bottomDivider);

// Updating Multiple Elements, Inserting the Company Leaders List Content
let unorderedlist = document.getElementById("ul-1");
var leadership = ["Alvin Jordon, CEO", "Rachel Cook, Sales Manager", "Jia Lee, Technology Manager", "Ajit Madhav, Senior Engineer"];
for(var i = 0; i < leadership.length; i++)
{
  let newListItem = document.createElement("li");
  unorderedlist.append(newListItem);
  newListItem.innerText = leadership[i];
}

// Setting the Image
let photo = document.getElementById("cover-image");
photo.src = 'images/pexels-the-lazy-artist-gallery-999267.jpg';

// Remove the Assignment Header
document.getElementById("assignment").remove();

// Hiding an extra hidden section of the page
let extraSection = document.getElementById("extra");
extraSection.textContent = navigator.userAgent;
extraSection.style.display = "none";

// Title the Company Home Page
let companyName = prompt("Please Give Your Company A Name");
document.getElementById("company").innerText = companyName;