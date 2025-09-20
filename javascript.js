document.addEventListener('DOMContentLoaded', function(){

    const todoInput=document.getElementById('todoInput')
    const addTodoButton=document.getElementById('addTodoButton')
    const todoList=document.getElementById('todoList')

    // JSON is a built-in global object in JavaScript — like Math or Date.
    // the JSON object has two methods in total. they are
    // 1. JSON.Stringify() - this converts objects and arrays into string for storage purposes
    // 2. JSON.parse() - this converts the string back into its original for when the data is called back

    let todos=JSON.parse(localStorage.getItem('todos')) || [] ;


    function renderTodos(){
        todoList.innerHTML='';
        todos.forEach((todo,index) => {
            const listItem=document.createElement('li');
            listItem.className='list-group-item d-flex justify-content-between align-items-center';

            if(todo.completed){
                listItem.classList.add('completed')
            };

            listItem.textContent=todo.text;

            const deleteButton=document.createElement('button')
            deleteButton.className='btn btn-danger btn-sm'
            deleteButton.textContent='Delete';
            deleteButton.addEventListener('click', ()=>{
                deleteTodo(index);
            })


            listItem.appendChild(deleteButton);
            listItem.addEventListener('click',()=>{
                toggleTodoComplete(index);
            })

            todoList.appendChild(listItem)
        });
    }



    function deleteTodo(index){
        todos.splice(index,1);
        saveTodos();
        renderTodos();
    }


    function toggleTodoComplete(index){
        todos[index].completed=!todos[index].completed;
        saveTodos();
        renderTodos();
    }









    function addTodo(){
        const taskText=todoInput.value.trim();
        if (taskText==='') return;
        todos.push({text:taskText,completed:false})
        todoInput.value='';
        saveTodos(); 
        renderTodos();
    }


    function saveTodos(){
        localStorage.setItem('todos',JSON.stringify(todos))
    }


    addTodoButton.addEventListener('click',addTodo)

    todoInput.addEventListener('keypress',(event)=>{
        if(event.key==='Enter'){
            addTodo()
        }
    })

    renderTodos()












})