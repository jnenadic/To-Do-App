const form   = document.querySelector('#barForm');   
const input  = document.querySelector('#newTask');   
const addBtn = document.querySelector('#addBtn');    
const list   = document.querySelector('#todo-list'); 
const badgeCount = document.querySelector('#badgeCount');
const clearBtn = document.querySelector('#clearBtn');


let tasks = JSON.parse(localStorage.getItem('todo') || '[]'); 

function save() {                                      
  localStorage.setItem('todo', JSON.stringify(tasks)); 
}              

function checkInput() {                            
  addBtn.disabled = input.value.trim() === '';     
}

function checkList() {
  const hasItems = tasks.length > 0;                 
  clearBtn.disabled = !hasItems;
}

function render() {                
  list.innerHTML = '';             

  for (let i = 0; i < tasks.length; i++) { 
    const t = tasks[i];                    
    const li = document.createElement('li');          
    li.className = 'task' + (t.done ? ' done' : '');  

    li.innerHTML = `                                
      <label>
        <input type="checkbox" ${t.done ? 'checked' : ''}> 
        <span class="txt">${t.text}</span>                  
      </label>
      <button class="remove" title="Clear">×</button>      
    `;

    li.querySelector('input').onclick = function () { 
      tasks[i].done = !tasks[i].done;                 
      save();                                         
      render();                                      
    };

    li.querySelector('.remove').onclick = function () { 
      tasks.splice(i, 1);                               
      save();                                           
      render();                                         
    };

    list.appendChild(li);  
  }

  let remaining = 0;                    
  for (let i = 0; i < tasks.length; i++) { 
    if (!tasks[i].done) remaining++;        
  }
  badgeCount.textContent = remaining;  

  clearBtn.disabled = (tasks.length === 0);
}


form.onsubmit = function (e) {      
  e.preventDefault();   
  //form validation            
  const text = input.value.trim();  
  if (text === '') return;          

  tasks.push({ text: text, done: false }); 
  save();      
  render();     
  form.reset(); 
  checkInput();
 
};

clearBtn.onclick = function () {
  tasks = [];
  save();
  render();        
};

 input.oninput = checkInput; 
 checkInput(); 
 render();     

