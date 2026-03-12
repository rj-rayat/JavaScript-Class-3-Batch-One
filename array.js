// task alu vorta

const name = "rayat" // string
const number = 1; //integer
const isActive = true; // boolean


const aluVorta = ["Potato", "Dhoniya", "Peyaj", "Morich", "Valatel", "Lobon"]
console.log(aluVorta)

const marks = [33, 23, 0, 12, 80, 90];
console.log(marks)

const mixList = ["Rayat", "Niaz", "Marjan", 45, 67, 9, 67, true, false]
console.log(mixList)

const isMove = [true, false, true, false]
console.log(isMove)


// Array length
const jsBatch = [9, 1653, "Era", "Mridula", "Ashik", "Tanmoy", true,"Tanmoy", "ronok", "ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok","ronok", ]
const totalItem = jsBatch.length
console.log(totalItem)

const favouriteMovies = ["Game of Thrones", "Stranger Things", "Avengers", "Wednesday", "Invasion", "One Piece", "From"]
const totalMoviesItem = favouriteMovies.length
console.log(totalMoviesItem)

// index array method
console.log(favouriteMovies[8])
console.log(favouriteMovies[5])
console.log(favouriteMovies[3])


// Array item update 
favouriteMovies[3]= "Singham";
console.log(favouriteMovies)


// Push Array Method // push method used to insert a new item at the end in the array
const luduPlayers = ["niaz", "rayhan", "Tanmay", "ASHIK", "Mahir", "Marjan", "Mridula", "Era"]
luduPlayers.push("Rayat");
console.log(luduPlayers)


// Pop array method // used to remove last item from the array
luduPlayers.pop()
console.log(luduPlayers)

// Shift array method // shift method used to remove the first item from the array
luduPlayers.shift()
console.log(luduPlayers)


// Includes array methods // icludes used to check specific item exist or not in the array

if (luduPlayers.includes("ASHIK")){
    console.log("Ashikiiiiik tumi valo hoye jaw")
}else{
    console.log("Hai haire ashik to nai kare bolbo")
}


// IndexOf array  method

const indexOfMridula = luduPlayers.indexOf("Mridula")
console.log(indexOfMridula)
luduPlayers[6]= "Mridula Jahan"
console.log(luduPlayers)


// concat method // used to join two array in a single array

const firstTeam = ["niaz", "marzan", "Tanmoy", "Era"]
console.log(firstTeam)

const secondTeam = ["Mridula", "Mahir", "Ashik"]
console.log(secondTeam)

const fullTeam = firstTeam.concat(secondTeam)
console.log(fullTeam)

// Slice Method /// search this in w3 school or google, you will find what slice do