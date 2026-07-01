const express = require('express');
const app = express();
const port = 3000;
const path = require('path');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

let todos = [
    {id: 1, title: 'Выполнить дз', completed: false}, 
    {id: 2, title: 'Погулять', completed: false}, 
    {id: 3, title: 'Сходить в магазин', completed: true}
]; 

let nextId = 4; 

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

//GET 
app.get('/todos', (req, res) => {
    res.json({
        success: true, 
        count: todos.length, 
        data: todos
    });
});

app.get('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);
    
    if (!todo) {
        return res.status(404).json({
            success: false,
            message: `Задача с ID ${id} не найдена`
        });
    }
    
    res.json({
        success: true,
        data: todo
    });
}); 

//POST
app.post('/todos', (req, res) => {
    const { title } = req.body;
    
    if (!title || title.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Название задачи обязательно'
        });
    }
    
    const newTodo = {
        id: nextId++,
        title: title.trim(),
        completed: false
    };
    
    todos.push(newTodo);
    
    res.status(201).json({
        success: true,
        message: 'Задача успешно создана',
        data: newTodo
    });
}); 

//PUT 
app.put('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { title, completed } = req.body;
    
    const todoIndex = todos.findIndex(t => t.id === id);
    
    if (todoIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `Задача с ID ${id} не найдена`
        });
    } 

    if (!title || title.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Название задачи обязательно'
        });
    }
    
    if (completed === undefined) {
        return res.status(400).json({
            success: false,
            message: 'Поле completed обязательно'
        });
    }
    
    todos[todoIndex] = {
        id: id,
        title: title.trim(),
        completed: completed === 'true' || completed === true
    };
    
    res.json({
        success: true,
        message: 'Задача успешно обновлена',
        data: todos[todoIndex]
    });
});

//DELETE 
app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    
    const todoIndex = todos.findIndex(t => t.id === id);
    
    if (todoIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `Задача с ID ${id} не найдена`
        });
    }
    
    const deletedTodo = todos[todoIndex];
    todos.splice(todoIndex, 1);
    
    res.json({
        success: true,
        message: 'Задача успешно удалена',
        data: deletedTodo
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});