function get_todos() {
    const string_Array = localStorage.getItem('todos')
    const all_todos = string_Array ? JSON.parse(string_Array) : []

    let output = document.getElementById('output')
    output.innerHTML = ''

    for (let i = 0; i < all_todos.length; i++) {
        output.innerHTML += `
            <div>
                <span>${all_todos[i]}</span>
                <button onclick="editTodo(${i})">Edit</button>
                <button onclick="deleteTodo(${i})">Delete</button>
            </div>
        `
    }
}

function save(event) {
    event.preventDefault()

    const userinput = document.getElementById('username')
    const string_Array = localStorage.getItem('todos')
    const oldvalues = string_Array ? JSON.parse(string_Array) : []

    oldvalues.unshift(userinput.value)
    localStorage.setItem('todos', JSON.stringify(oldvalues))

    userinput.value = ''
    get_todos()
}

/* ===== Delete Todo ===== */
function deleteTodo(index) {
    const string_Array = localStorage.getItem('todos')
    const todos = string_Array ? JSON.parse(string_Array) : []

    todos.splice(index, 1)
    localStorage.setItem('todos', JSON.stringify(todos))
    get_todos()
}

/* ===== Edit Todo ===== */
function editTodo(index) {
    const string_Array = localStorage.getItem('todos')
    const todos = string_Array ? JSON.parse(string_Array) : []

    const updatedValue = prompt("Edit your todo:", todos[index])

    if (updatedValue !== null && updatedValue.trim() !== '') {
        todos[index] = updatedValue
        localStorage.setItem('todos', JSON.stringify(todos))
        get_todos()
    }
}


get_todos()