/*******************************************************
 * Practice with Arrays — Full Submission (Steps 1–18)
 *******************************************************/

/* STEP 1
Create a string array with five favorite movies.
Display the second movie.
*/
console.log("STEP 1:");
const favMoviesStep1 = ["Inception", "Interstellar", "The Dark Knight", "Spider-Man: Into the Spider-Verse", "Whiplash"];
console.log(favMoviesStep1[1]); // second movie
console.log("--------------------------------------------------\n");


/* STEP 2
Declare array called movies using function constructor with length 5,
assign movies to indices, display the first movie.
*/
console.log("STEP 2:");
const moviesStep2 = new Array(5);
moviesStep2[0] = "Inception";
moviesStep2[1] = "Interstellar";
moviesStep2[2] = "The Dark Knight";
moviesStep2[3] = "Spider-Man: Into the Spider-Verse";
moviesStep2[4] = "Whiplash";
console.log(moviesStep2[0]); // first movie
console.log("--------------------------------------------------\n");


/* STEP 3
Copy step 2. Add a new movie into the 3rd position.
Display length (should be 6).
*/
console.log("STEP 3:");
const moviesStep3 = new Array(5);
moviesStep3[0] = "Inception";
moviesStep3[1] = "Interstellar";
moviesStep3[2] = "The Dark Knight";
moviesStep3[3] = "Spider-Man: Into the Spider-Verse";
moviesStep3[4] = "Whiplash";

// 3rd position = index 2. Insert at index 2:
moviesStep3.splice(2, 0, "Dune");
console.log(moviesStep3.length); // should be 6
console.log("--------------------------------------------------\n");


/* STEP 4
Literal notation, 5 movies. Use delete to remove first movie.
Display contents.
*/
console.log("STEP 4:");
const moviesStep4 = ["Inception", "Interstellar", "The Dark Knight", "Dune", "Whiplash"];
delete moviesStep4[0]; // leaves an "empty" slot (undefined)
console.log(moviesStep4);
console.log("--------------------------------------------------\n");


/* STEP 5
Literal notation, 7 movies. Use for/in to display each movie.
*/
console.log("STEP 5:");
const moviesStep5 = ["Inception", "Interstellar", "The Dark Knight", "Dune", "Whiplash", "Parasite", "Toy Story"];
for (const index in moviesStep5) {
  console.log(moviesStep5[index]);
}
console.log("--------------------------------------------------\n");


/* STEP 6
Copy step 5. Use for/of to display each movie.
*/
console.log("STEP 6:");
const moviesStep6 = ["Inception", "Interstellar", "The Dark Knight", "Dune", "Whiplash", "Parasite", "Toy Story"];
for (const movie of moviesStep6) {
  console.log(movie);
}
console.log("--------------------------------------------------\n");


/* STEP 7
Copy step 5. Using for/of, display each movie in a sorted view.
*/
console.log("STEP 7:");
const moviesStep7 = ["Inception", "Interstellar", "The Dark Knight", "Dune", "Whiplash", "Parasite", "Toy Story"];
for (const movie of moviesStep7.slice().sort()) {
  console.log(movie);
}
console.log("--------------------------------------------------\n");


/* STEP 8
Copy step 5. Create leastFavMovies with 3 movies you regret watching.
Display both arrays EXACTLY with spacing format.
*/
console.log("STEP 8:");
const moviesStep8 = ["Inception", "Interstellar", "The Dark Knight", "Dune", "Whiplash", "Parasite", "Toy Story"];
const leastFavMovies = ["Movie 43", "Catwoman", "The Last Airbender"];

console.log("Movies I like:\n");
for (const movie of moviesStep8) {
  console.log(movie);
}

console.log("\nMovies I regret watching:\n");
for (const movie of leastFavMovies) {
  console.log(movie);
}
console.log("--------------------------------------------------\n");


/* STEP 9
Copy step 8. concat() them into a single array called movies.
Display the list in reverse sorted.
*/
console.log("STEP 9:");
const moviesILikeStep9 = ["Inception", "Interstellar", "The Dark Knight", "Dune", "Whiplash", "Parasite", "Toy Story"];
const leastFavMoviesStep9 = ["Movie 43", "Catwoman", "The Last Airbender"];

let moviesStep9 = moviesILikeStep9.concat(leastFavMoviesStep9);
moviesStep9 = moviesStep9.slice().sort().reverse();
for (const movie of moviesStep9) {
  console.log(movie);
}
console.log("--------------------------------------------------\n");


/* STEP 10
Copy step 9. Use an array function to return just the last item and display it.
(Using an arrow function.)
*/
console.log("STEP 10:");
const getLastItem = (arr) => arr[arr.length - 1];
console.log(getLastItem(moviesStep9));
console.log("--------------------------------------------------\n");


/* STEP 11
Copy step 10. Remove previous method and use a method to return just the first item.
*/
console.log("STEP 11:");
const moviesStep11 = moviesStep9.slice(); // copy
console.log(moviesStep11.shift()); // first item
console.log("--------------------------------------------------\n");


/* STEP 12
Programmatically retrieve movies you do not like and return their indices.
Then using those indices, programmatically add movies you do like.
*/
console.log("STEP 12:");
let moviesStep12 = ["Inception", "Catwoman", "Interstellar", "Movie 43", "Dune", "The Last Airbender"];

// define disliked titles (could come from leastFavMovies)
const disliked = ["Catwoman", "Movie 43", "The Last Airbender"];

// get indices of disliked movies
const dislikedIndices = moviesStep12
  .map((title, idx) => (disliked.includes(title) ? idx : -1))
  .filter((idx) => idx !== -1);

console.log("Disliked indices:", dislikedIndices);

// replace disliked movies with liked ones (same count)
const replacements = ["The Dark Knight", "Whiplash", "Parasite"];
dislikedIndices.forEach((idx, i) => {
  moviesStep12[idx] = replacements[i];
});

console.log("Updated movies array:", moviesStep12);
console.log("--------------------------------------------------\n");


/* STEP 13
Multi-dimensional array with movie + ranking 1-5.
Loop and filter out ONLY movie names using filter() and primitive data type.
*/
console.log("STEP 13:");
const moviesRanked = [
  ["Inception", 1],
  ["Interstellar", 2],
  ["The Dark Knight", 3],
  ["Dune", 4],
  ["Whiplash", 5],
];

// filter out only strings from each sub-array and display
for (const pair of moviesRanked) {
  const namesOnly = pair.filter((item) => typeof item === "string");
  // each pair has one string, so print it
  console.log(namesOnly[0]);
}
console.log("--------------------------------------------------\n");


/* STEP 14
Employees array. Anonymous function showEmployee(employees).
Output EXACT format (Employees: then names uppercase each on new line).
*/
console.log("STEP 14:");
const employees = ["Zak", "Jessica", "Mark", "Fred", "Sally"];

const showEmployee = function (arr) {
  console.log("Employees:\n");
  for (const emp of arr) {
    console.log(emp.toUpperCase());
  }
};

showEmployee(employees);
console.log("--------------------------------------------------\n");


/* STEP 15
Filter false, null, 0 and blank values from an array.
Test data + expected output.
*/
console.log("STEP 15:");
function filterValues(arr) {
  // removes: false, null, 0, "", undefined, NaN
  return arr.filter(Boolean);
}

console.log(filterValues([58, "", "abcd", true, null, false, 0])); // [58, "abcd", true]
console.log("--------------------------------------------------\n");


/* STEP 16
Get a random item from an array.
*/
console.log("STEP 16:");
function getRandomItem(arr) {
  const idx = Math.floor(Math.random() * arr.length);
  return arr[idx];
}

const nums = [1,2,3,4,5,6,7,8,9,10];
console.log(getRandomItem(nums));
console.log("--------------------------------------------------\n");


/* STEP 17
Get the largest number from a numeric array.
*/
console.log("STEP 17:");
function getLargestNumber(arr) {
  return Math.max(...arr);
}

console.log(getLargestNumber([10, 54, 2, 99, 3, 77])); // 99
console.log("--------------------------------------------------\n");


/* STEP 18 (extra helpful for submission)
Alternative largest number solution without Math.max (loop approach).
(Some instructors prefer this.)
*/
console.log("STEP 18 (Alternative Largest via loop):");
function getLargestNumberLoop(arr) {
  let largest = arr[0];
  for (const n of arr) {
    if (n > largest) largest = n;
  }
  return largest;
}

console.log(getLargestNumberLoop([10, 54, 2, 99, 3, 77])); // 99
console.log("--------------------------------------------------\n");
