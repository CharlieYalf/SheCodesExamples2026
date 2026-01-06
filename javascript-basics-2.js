// This section shows objects
let person = {
  name: "Charlie",
  age: 30,
  preferences: {
    likesCoding: true,
    likesCooking: true,
  },
};

let person2 = {
  name: "Alfalfa",
  age: 6,
  preferences: { likesCoding: false, likesCooking: true, likesEating: true },
};

console.log(person);
console.log(person.age);
console.log(person2.preferences.likesCoding);

const person3 = {
    name: "Rachel",
    age: 30,
    City: "Brisbane"
}

const {name, ...other } = person2;

console.log(other)
