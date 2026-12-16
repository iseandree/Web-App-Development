"use strict"
const VIEWER = document.getElementById("hero-viewer");

// The Hero() constructor function will need accept input arguments
function Hero(heroName, realName, homeWorld, superPowers, weakness)
{
  this.heroName = heroName;
  this.realName = realName;
  this.homeWorld = homeWorld;
  this.superPowers = superPowers;
  this.weakness = weakness;
}

// The HeroCard() constructor function accepts Hero data as input argument, and will return a new HeroCard() object
function HeroCard(hero)
{
  this.html = document.createElement("div");
  this.html.className = "flex-col hero-card"

  for(let properties in hero)
  {
    let label = document.createElement("p");
    let heroInfo = document.createElement("p");

    label.innerText = properties.toUpperCase();
    heroInfo.innerText = hero[properties];

    this.html.append(label);
    this.html.append(heroInfo);
  }
}

// The createHero function collects the form data, creates the new HeroCard() and appends it to the hero-viewer
function createHero()
{
  let hero = new Hero(
    document.getElementById("heroname").value,
    document.getElementById("realname").value,
    document.getElementById("home").value,
    document.getElementById("superpowers").value,
    document.getElementById("weakness").value,
  );

  let card = new HeroCard(hero);
  VIEWER.append(card.html);
}