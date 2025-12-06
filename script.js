const addButton = document.getElementById('add-task');
const lisitem = document.getElementById('list-item');

addButton.addEventListener('click', ()=>{
    const inputValue = document.getElementById('item-value');
    let input  = inputValue.value;

    if(input == ""){
        alert("Please enter input");
        return;
    }

    const li = document.createElement('li');
    li.textContent = input;

    const deletebtn = document.createElement('button');
    deletebtn.textContent = "remove";

    li.appendChild(deletebtn);

    deletebtn.addEventListener('click', ()=>{
        li.remove();
    });

    lisitem.appendChild(li);

    inputValue.value = "";
})