
// Add a “Reload Users” button.When clicked, re-fetch the data from the API to refresh the list.

let reloadBtn = document.getElementById('reloadBtn');
reloadBtn.addEventListener('click',()=>{
fetching();
})

// 1. GET Request – Fetch and Display Users
async function fetching(){
      // While fetching data, show a “Loading...” message.
  let loading = document.getElementById('loading');
         loading.style.display = "block";

      try{
let res = await fetch('https://jsonplaceholder.typicode.com/users');
let result = await res.json();
console.log(result);
// If the request fails (e.g., network error), show an error message instead of blank content.
      }catch(error){
            alert(error)
      }
       loading.style.display = "none";
}

fetching();

setInterval(fetching,5000);

let userForm =document.querySelector('#userForm');
userForm.addEventListener('submit',(e)=>{
e.preventDefault();

let nameValue = document.querySelector('#name').value
let emailValue = document.querySelector('#email').value
let cityValue = document.querySelector('#city').value
console.log(nameValue)
console.log(emailValue)
console.log(cityValue)

// Validation: Ensure that all fields are filled before submitting.
 if (!nameValue || !emailValue || !cityValue) {
    alert("Please fill all fields!");
    return; 
  } 

function postValue(){
 let user={
      name :nameValue,
      email :emailValue,
      city :cityValue,
 }
// 2. POST Request – Add a New User
 fetch('https://jsonplaceholder.typicode.com/users', {
      method : 'POST', 
      body : JSON.stringify(user)
})
.then(res => res.json())
.then(result => console.log(result));
    displayNewUser(nameValue, emailValue, cityValue);
//     Show a success message when the user is added.
alert('form is submitted');
}
postValue();
});

// displayNewUser
function displayNewUser(nameValue, emailValue, cityValue){
      let div11 = document.getElementById('div-11');
      div11.innerHTML +=`
      <div class="border h-[30vh] w-[25vw]  rounded-3xl border border-gray-400 bg-pink-100 pt-4 pl-4">
        <h3>${nameValue}</h3>
<p><strong>Email:</strong>${emailValue}</p>
<p><strong>city:</strong>${cityValue}</p>
 <div>
            <button  class="p-2 rounded bg-green-400 " >EDIT</button>
            <button class=" p-2 rounded bg-red-400 ">Delete</button>
        </div>
    </div>
    `;
}

// edit button 

let editButtons = document.querySelectorAll('.edit-btn');
editButtons.forEach( btn => {
      btn.addEventListener('click',()=>{
            let id = btn.getAttribute('data-id');
              let newName = prompt("Enter a new name");
                if (!newName) return;
                 document.getElementById(`name-${id}`).innerText = newName; 

            //      3. PUT Request – Update an Existing User
                 fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method : 'PUT', 
      body : JSON.stringify({name: newName})
                 })
.then(res => res.json())
.then(data => console.log("updated:",data))
 .catch(err => console.log("Error:", err))

// Display a success message upon completion. 
 alert('Updated successfully');
  })
})

// Refresh the list of users after updating.
fetching();
// delete buttons 
let dellButtons = document.querySelectorAll('.dell-btn');
dellButtons.forEach(bttn=>{
      bttn.addEventListener('click',()=>{
            let id = bttn.getAttribute('data-id');
            let confirmMsg = confirm("Are you sure you want to delete this user?");
            if (!confirmMsg) return;

             fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method : 'DELETE', 
   })
.then(res =>{
      // Remove the deleted user from the UI.
      console.log(`User ${id} is deleted`);
      document.getElementById(`div-${id}`).remove();
      alert(`User ${id} is deleted`);

})

 .catch(err => console.log("Error:", err))
  })
})

// it was test .
let userData={
name : 'mishal',
id : 13,
}

fetch('https://jsonplaceholder.typicode.com/users',{
      method : 'POST',
      body :JSON.stringify(userData)
})
.then(res => res.json())
 .then(console.log);


 

