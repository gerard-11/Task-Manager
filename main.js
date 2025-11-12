const taskForm=document.getElementById('Task-form');
const taskList=document.getElementById('Task-list');

loadTask();

taskForm.addEventListener('submit',(event)=>{
    event.preventDefault();
    const taskInput=document.getElementById('Task-input');
    const task= taskInput.value;

    if (task){
        taskList.append(createTaskElement(task)) // devuelve lo que sea que valga task al final de resolver la funcion createTaskElement y esto lo devuelve como un elemento li porque eso indica la funcion
        storeTaskInLocalStorage(task);
        taskInput.value='';// esta linea sirve parsa dejar el input en blanco
    }
});


function createTaskElement(task){
    const li= document.createElement("li") // dentro del bloque de la funcion siempre que se ejecuta obtiene una copia de la misma, independiente a las demas li's. si la declaro globalmnete cada ejecucion solo se sobreescribira
    li.textContent=task;

    li.append(createButton(' ❌','delete-button'), createButton('️ ️️️️️️🖊️ ️', 'edit-button')) // aquí estamos pensando ya en como vamos a identificar los botones para editarlos o eliminarlos

    return li
};

function createButton(text, className){// necesitamos crea los botones dlt y edit por medio de esta funcion, estos botones van contener un texto y una clase
    const btn= document.createElement('span');

    btn.textContent=text;
    btn.className=className;
    return btn;
};

taskList.addEventListener('click',(event)=>{
   if(event.target.classList.contains('delete-button')){
       deleteTask(event.target.parentElement);//parent.Element va al elemento contenedro inmediato hacia arriba de donde ocurre el evento en este caso mis span estan dentro de un li para tomarlotodoymanipularlo
   }else if(event.target.classList.contains('edit-button')){
    editTask(event.target.parentElement);
   }
});

function deleteTask(taskItem){
    if(confirm('¿Estas seguro/a de borrar este elemento?')){
        taskItem.remove()
        updateLocalStorage()
    }
};

function editTask(taskItem){
    const newTask=prompt('Edita la tarea', taskItem.firstChild.textContent);
    if(newTask.trim() === '') return
    if(newTask ){
        taskItem.firstChild.textContent=newTask;// firstchild hace referencia al primer nodo hijo del elemento li que en este caso es un texto y asi dejamos intactos los botones
       updateLocalStorage()
    }
}

function storeTaskInLocalStorage(task){
    const tasks=JSON.parse(localStorage.getItem('tasks') || '[]'); // json.parse solo puede convertir strings validos en objetos de js '[]' es un string valido sin '' es un array y no se puede convertir
    tasks.push(task);
    localStorage.setItem('tasks',JSON.stringify(tasks)); // setItem guarda datos en pares clave:valor como strings(key=taks value=la conversion de task a json.stringify si se quieren guardas como objetos o arrays)
}

function loadTask(){
    const tasks=JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks.forEach((task) => {
        taskList.appendChild(createTaskElement(task));
    })

}

function updateLocalStorage(){
    const tasks= Array.from(taskList.querySelectorAll('li')).map(li=> li.firstChild.textContent);//crea un array con los nodos de texto contenidos en cada li
    localStorage.setItem('tasks',JSON.stringify(tasks));// los guarda en el localstorage
}

const themeToggle=document.getElementById('Toggle-theme-btn');
const currentTheme=localStorage.getItem('theme');
console.log(currentTheme);

themeToggle.addEventListener('click',()=>{
    document.body.classList.toggle('dark-theme');
    const theme=document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    localStorage.setItem('theme',theme);
    console.log(currentTheme);
});

if(currentTheme === 'dark'){ // esto se usa para guardar la persistencia del tema al iniciar la app
    document.body.classList.add('dark-theme');
}

const listadetaks=JSON.parse(localStorage.getItem('tasks') );
console.log( listadetaks);


