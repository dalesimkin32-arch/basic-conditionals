/* basic conditionals if workshop */
console.log(`Halo Whirled!`);

let age = 2;
let legalDrivingAge = 17;
let movieRating = "PG";

if (age > legalDrivingAge) {
  console.log("You're old enough to drive!");
} else if (age === legalDrivingAge) {
  console.log("You're just old enough to drive!");
} else {
  console.log("You can't drive yet!");
}



if (age > 17) {
  console.log("You can watch any movie!");
} else if (age === 17) {
  if (movieRating === "PG") {
    console.log("You can watch the movie!");
  }

}