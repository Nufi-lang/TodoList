
const todoList=[{
  name :'make dinner',
  dueDate : '2025-08-26'
},{
  name :'wash dishes',
  dueDate : '2025-08-26'
}];




renderList();

function renderList(){
  let todoListHTML = '';
  
  ///*
  todoList.forEach(function(listObj, index){

  const{name,dueDate} = listObj;

  const html = `
  <div>${name}</div>
  <div>${dueDate}</div>
  <button onclick="
    todoList.splice(${index}, 1);
    renderList();
    " 
    class= "css-delete-button js-delete-button">
    Delete
  </button>
  `;
  
  todoListHTML += html;
  
  });

  document.querySelector('.js-div').innerHTML = todoListHTML;

  document.querySelectorAll('.js-delete-button')  
    .forEach((deleteButton,index) => {
      deleteButton.addEventListener('click',() => {
        todoList.splice(index,1);
        renderList();
      })
    });

  
  //*/
  /*
  
  for(let i=0;i<todoList.length;i++){
    const listObj = todoList[i];

    //const name = listObj.name;
    //const dueDate = listObj.dueDate;
    
    const {name,dueDate} = listObj;

    const html = `
    <div>${name}</div>
    <div>${dueDate}</div>
    <button onclick="
      todoList.splice(${i},1);
      renderList();
    " class="css-delete-button">Delete</button>
    
    `;
    
    todoListHTML += html;

    document.querySelector('.js-div').innerHTML = todoListHTML;
  }
    */
}





function addTodo(){ 
  const nameInput =document.querySelector('.js-name-input');
  const name = nameInput.value;
  const dueDateInput = document.querySelector('.js-due-date-input');
  const dueDate = dueDateInput.value;
  todoList.push({
    name,
    dueDate
  });
  
  nameInput.value = '';
  renderList();
}


  