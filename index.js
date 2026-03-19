'use strict';

const cakeRecipes = require("./cake-recipes.json");
const prompt = require('prompt-sync')();

let savedRecipes = [];

// --- FUNCTIES ---

// Hulpfunctie: Print de namen 
const printRecipeNames = (recipeList) => {
  if (recipeList.length === 0) {
    console.log("Geen recepten gevonden.");
    return; 
  }
  
  recipeList.forEach(recipe => {
    // Hier gebeurt de Object Destructuring!
    const { Name } = recipe; 
    console.log(Name);
  });
};

// Functie 1: Unieke auteurs 
const getAuthors = (recipes) => {
  const uniqueAuthors = []; 
  recipes.forEach(recipe => {
    if (!uniqueAuthors.includes(recipe.Author)) {
      uniqueAuthors.push(recipe.Author);
    }
  });
  return uniqueAuthors;
};

// Functie 2: Recepten zoeken op auteur 
const getRecipesByAuthor = (recipes, author) => {
  return recipes.filter(recipe => recipe.Author === author);
};

// Functie 3: Recepten zoeken op basis van een ingrediënt 
const getRecipesByIngredient = (recipes, ingredient) => {
  return recipes.filter(recipe => {
    return recipe.Ingredients.some(ing => ing === ingredient);
  });
};

// Functie 4: Zoek een recept op naam 
const getRecipeByName = (recipes, name) => {
  return recipes.find(recipe => recipe.Name.includes(name));
}; 

// Functie 5: Haal ingrediënten op 
const getAllIngredients = (recipes) => {
  return recipes.reduce((allIngredients, recipe) => {
    return allIngredients.concat(recipe.Ingredients);
  }, []);
};

// --- HET MENU ---

const displayMenu = () => {
  console.log("\nRecipe Management System Menu:");
  console.log("1. Show All Authors");
  console.log("2. Show Recipe names by Author");
  console.log("3. Show Recipe names by Ingredient");
  console.log("4. Get Recipe by Name");
  console.log("5. Get All Ingredients of Saved Recipes");
  console.log("0. Exit");
  const choice = prompt("Enter a number (1-5) or 0 to exit: ");
  return parseInt(choice);
}

let choice;

do {
  choice = displayMenu();

  switch (choice) {
    case 1: { 
      const savedAuthors = getAuthors(cakeRecipes);
      console.log("\n--- Lijst met unieke auteurs ---");
      savedAuthors.forEach(author => console.log(author));
      break;
    } 
    case 2: {
      const authorInput = prompt("Enter the name of the author: ");
      const recipesByAuthor = getRecipesByAuthor(cakeRecipes, authorInput);
      console.log(`\n--- Recepten van ${authorInput} ---`);
      printRecipeNames(recipesByAuthor);
      break;
    }
    case 3: {
      const ingredientInput = prompt("Enter an ingredient: ");
      const recipesByIngredient = getRecipesByIngredient(cakeRecipes, ingredientInput);
      console.log(`\n--- Recepten met ${ingredientInput} ---`);
      printRecipeNames(recipesByIngredient);
      break;
    }
    case 4: {
      const recipeInput = prompt("Enter the name of the recipe: ");
      const foundRecipe = getRecipeByName(cakeRecipes, recipeInput);
      
      if (foundRecipe) {
        console.log(`\n--- Recept Gevonden: ${foundRecipe.Name} ---`);
        console.log(foundRecipe);
        
        const saveChoice = prompt("Do you want to save this recipe? (y/n): ");
        if (saveChoice.toLowerCase() === 'y') {
          savedRecipes.push(foundRecipe);
          console.log("Recept succesvol opgeslagen!");
        }
      } else {
        console.log("Geen recept gevonden. Probeer een andere naam.");
      }
      break;
    }
    case 5: {
      if (savedRecipes.length === 0) {
        console.log("Je hebt nog geen recepten bewaard! Gebruik eerst optie 4.");
      } else {
        console.log("\n--- Boodschappenlijstje ---");
        const finalIngredients = getAllIngredients(savedRecipes);
        console.log(finalIngredients); 
      }
      break;
    }
    case 0:
      console.log("Exiting...");
      break;
    default:
      console.log("Invalid input. Please enter a number between 0 and 5.");
  }
} while (choice !== 0);