const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const btn = document.getElementById("btn");
const btnClearAll = document.getElementById("btnClearAll");

let initialTodos = [
    {id: 1, task: "Mua banh chung", done: false},
    {id: 2, task: "Don nha don tet", done: false},
    {id: 3, task: "Goi banh chung", done: false},
    {id: 4, task: "Trang tri nha cua", done: false},
    {id: 5, task: "Mua phong bao li xi", done: false},
    {id: 6, task: "Chuan bi mam ngu qua", done: false},
];


//render
const renderElement = () => {
    let html = "";
    initialTodos.forEach((todo, index) => {
        html += `<li style = "list-style: none;">
            <input ${todo.done ? "checked" : ""} onclick="handleChangeDone(${index})" type="checkbox">
            ${todo.done ? `<s>${todo.task}</s>` : `<span>${todo.task}</span>`}
            <button onclick="handleDelete(${index})">Xóa</button>
            <button onclick="handleUpdate(${index})">Sửa</button>
        </li>`
    });
    taskList.innerHTML = html;
}

renderElement();

//xu ly checkbox
const handleChangeDone = (index) => {
    //chuyen doi giua cac o checkbox
    initialTodos[index].done = !initialTodos[index].done;

    //them vao Local
    localStorage.setItem("myTodos", JSON.stringify(initialTodos));

    renderElement();
}

//ham Them
btn.addEventListener("click", () => {
    const input = taskInput.value.trim();

    if(input === ""){
        alert("Khong duoc de trong!");
        return;
    }

    const newTask = {
        id: initialTodos.length +1,
        task: input,
        done: false,
    }

    initialTodos.push(newTask);

    //luu vao trong Local
    localStorage.setItem("myTodos", JSON.stringify(initialTodos));

    //Duyet lai danh sach moi nhat
    renderElement();

    taskInput.value = "";
});


//Xoa
const handleDelete = (index) => {
    const check = confirm(`Bạn có chắc chắn muốn Xóa ${initialTodos[index].task}`);

    if(check){
        initialTodos.splice(index, 1);

        localStorage.setItem("myTodos", JSON.stringify(initialTodos));

        renderElement();
    }
}


//Update
const handleUpdate = (index) => {
    const newTask = prompt("Nhap ten moi", initialTodos[index].task);

    if(newTask.trim() === ""){
        alert("Khong duoc de trong!");
        return;
    }

    initialTodos[index].task = newTask.trim();

    localStorage.setItem("myTodos", JSON.stringify(initialTodos));

    renderElement();
}

btnClearAll.addEventListener("click", () => {
    const checkClear = confirm("Bạn có chắc chắn muốn xóa Toàn Bộ công việc chuẩn bị tết không?");

    if(checkClear){
        initialTodos = [];

        localStorage.clear();

        renderElement();
    }
})