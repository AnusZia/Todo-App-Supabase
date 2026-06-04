
const { createClient } = supabase



// Create a single supabase client for interacting with your database
const PROJECT_URL =  "https://owmguntvkqchsksuqzdh.supabase.co"
const PUBLISH_KEY =  "sb_publishable_WPa9c997m1nW6jl6kJ85ag_eFczDtef"




const supabaseClient = createClient(PROJECT_URL,PUBLISH_KEY)
console.log(supabaseClient);



async function addTodo(){
        const task= document.getElementById("taskInput")
        const {data , error}=await supabaseClient
     
  .from('todos')
  .insert([{ task: task.value }])

  document.getElementById("taskInput").value = "";
  getTodos();

  if (error){
        console.log(error)
  }
  else {
        alert("added successfully")
  }

  
}

async function getTodos(){

        const {data , error}=await supabaseClient
       
  .from('todos')
  .select("*")
  console.log(data)

  const todoList=document.getElementById("todoList");

  todoList.innerHTML="";
  data.forEach((todo)=> {
      todoList.innerHTML += `
<li>
    <span>${todo.task}</span>

    <div class="actions">
        <button
            class="edit-btn"
            onclick="editTodo(${todo.id})"
        >
            Edit
        </button>

        <button
            class="delete-btn"
            onclick="deleteTodo(${todo.id})"
        >
            Delete
        </button>
    </div>
</li>
`;

  });

}
async function deleteTodo(id){
      const { error } = await supabaseClient
      .from('todos')
      .delete()
      .eq("id", id)
      if(error){
            console.log(error)

      }
      else{
            getTodos()
      }
}

async function editTodo(id){

      const newTask= prompt("Enter New Task")

      const { error } = await supabaseClient
      .from('todos')
      .update({
            task : newTask}
      )
      .eq("id", id)
      if(error){
            console.log(error)

      }
      else{
            getTodos()
      }
}