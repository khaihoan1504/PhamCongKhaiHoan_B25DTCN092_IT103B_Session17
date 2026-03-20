const todoList = document.getElementById("todoList");

const todos = [
    {id: 1, task: "Mua banh chung", done: false},
    {id: 2, task: "Don nha don tet", done: false},
    {id: 3, task: "Goi banh chung", done: false},
    {id: 4, task: "Trang tri nha cua", done: false},
];

const renderTodoList = (todos) => {
    let html = "";
    if(Array.isArray(todos)){
        
        todos.forEach((todo) => {
            html += `<li>
                <span>${todo.task}</span>
                <span style="padding: 20px">${todo.done ? "Hoàn thành" : "Chưa làm"}</span>
            </li>`
        });
        todoList.innerHTML = html;
    }
    
}

renderTodoList(todos);

localStorage.setItem("myTodos", JSON.stringify(todos));