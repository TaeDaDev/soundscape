import { displayMessage } from "./ui.js";

console.log("Main JS loaded");
console.log(displayMessage());

fetch("https://jsonplaceholder.typicode.com/users/1")
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    // Log the data here
    console.log(data);
  })
  // Add catch here
  .catch((error) => {
    console.error("Error fetching data:", error);
  });
