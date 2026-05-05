/* =========================================
   SESSION 6: PRO USER MANAGEMENT SYSTEM
   ========================================= */


// STEP 1: Get elements from HTML
// - form
let usersForm = document.getElementById("form")
// - name input
let nameInput = document.getElementById("name")
// - age input
let ageInput = document.getElementById("age")
// - list container
let list = document.getElementById("list")

// console.log(usersForm)
// console.log(nameInput)
// console.log(ageInput)
// console.log(list)

// STEP 2: Create array to store users
// users will hold all added data
let users = []


// STEP 3: Listen to form submit event
// prevent page reload using e.preventDefault()
usersForm.addEventListener("submit", function (e) {
   e.preventDefault()
   // STEP 4: Get input values
   // read name and age from inputs

   let name = nameInput.value
   let age = ageInput.value
   // console.log(name);
   // console.log(age);
   
   // STEP 5: Validation
   // check if inputs are empty
   // you can use trim() to ignore spaces

   if (name === "" || age === "") {
      alert("plase enter your data")
   }

   // STEP 6: Create object
   // create user object with name and age

   let user = {
      //key : value
      Uname: name,
      Uage: age
   }
   // console.log(user)
   // STEP 7: Add object to array
   // push user into users array


   users.push(user)
   displayUsers()
   saveData()
    
//Reset form clear inputs after adding user
   usersForm.reset()
   console.log(users);
})




// STEP 8: Display data
// create function to show users in HTML
// loop over array and render each user
function displayUsers() {
   list.innerHTML = ""
   users.forEach((user, index) => {
      list.innerHTML += `<div class="user-card"> 
      <p><strong>${user.Uname}</strong> - Age: ${user.Uage}</p> 
      <button onclick="deleteUser(${index})">Delete 🗑️</button> 
      <button onclick="UpdateUser(${index})">Update </button>
    </div> 
  `;
   })
}


// STEP 9: Save data in LocalStorage
// use JSON.stringify to save array
function saveData() {
   localStorage.setItem("users", JSON.stringify(users))
}
console.log(localStorage.getItem("users"));


// STEP 10: Load data from LocalStorage
// use JSON.parse to get data back
function loadData() {
   let storagData = localStorage.getItem("users")
   // if data exists → display it
   if (storagData) {
      users = JSON.parse(storagData)
      displayUsers()
   }
}

loadData()

// STEP 11: Delete user (CRUD)
// remove user using index
// update display and storage

function deleteUser(index) {
   users.splice(index, 1)
   displayUsers()
   saveData()
}

function UpdateUser(){

}


// Full flow
// user enters data → validate → store → display → save → reset form → load again