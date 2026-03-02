    const name = document.getElementById("rep-name");
    const contact = document.getElementById("con-number");
    const display = document.getElementById("disply")

let newList = [];
let editIndex = null;

async function fetchContact() {
    try {
        // Fetch data from a specified API endpoint
        const response = await fetch('https://jsonplaceholder.typicode.com/users'); // Replace with your actual API URL

        // Check if the request was successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const contacts = await response.json();
        newList = contacts;
        console.log(newList);

        displayContact(newList);

    } catch (error) {
        // Handle any errors that occurred during the fetch operation
        console.error('Error fetching contacts:', error);
    }
}


function displayContact(data){
  display.innerHTML = " "; 
 data.forEach((contact, index) => {
    const row =  document.createElement("tr");

       row.innerHTML = `<td class="tbl fs-5">${contact.name}</td>
                    <td class="tbl fs-5">${contact.phone}</td>
                    <td><button  class="btn btn-info fs-5 edit" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="editCont(${index})">Edit</button>
                <button class="btn btn-info fs-5 delete" onclick="deleteCont(${index})">Delete</button></td>
                ` 
                    console.log(row);                                               
    display.appendChild(row);
});
}

function saveData() {

    const inputData = {
        name: name.value.trim(),
        phone: contact.value.trim()
    }

    if (editIndex !== null) {
        // Editing existing contact
        newList[editIndex] = inputData;
        editIndex = null; // reset after update
    } else {
       // Adding new contact — check for duplicates
        const duplicate = newList.some(contact => 
            contact.name.toLowerCase() === inputData.name.toLowerCase() || 
            contact.phone === inputData.phone
        );

        if (duplicate) {
            alert("This name or phone number is already saved!");
            return; // stop execution
        }
        if (inputData.name === "" || inputData.phone === "") {
    alert("Fill all input fields");
    return; // stop execution
        }
            newList.push(inputData);
    }

    // Close modal
    const modalElement = document.getElementById('exampleModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    modal.hide();

    // Refresh table
    displayContact(newList);

    // Clear input fields
    name.value = "";
    contact.value = "";

}

function searchContact() {
    const query = document.getElementById("search").value.toLowerCase();

    const filtered = newList.filter(contact =>
        contact.name.toLowerCase().includes(query) ||
        contact.phone.includes(query)
    );
// document.getElementById("search").value = " ";
    displayContact(filtered);
    
}

function editCont(index){

   const selectedContact = newList[index];

   document.getElementById("rep-name").value = selectedContact.name;
   document.getElementById("con-number").value = selectedContact.phone;
   editIndex = index;
}

function deleteCont(index){
    // Remove the item from the array
    newList.splice(index, 1);

    // Re-render the table
    displayContact(newList);
}

fetchContact();