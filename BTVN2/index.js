const taskList = document.getElementById("taskList");

const initialTodos = [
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
        </li>`
    });
    taskList.innerHTML = html;
}

renderElement();


//Checkbox
const handleChangeDone = (index) => {
    //cap nhap lai trang thai cong viec
    initialTodos[index].done = !initialTodos[index].done;

    //luw vao LocalStorage
    localStorage.setItem("myTodos", JSON.stringify(initialTodos));

    renderElement();
}