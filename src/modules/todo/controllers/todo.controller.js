import {createTodoService, deleteTodoById, getAllTodosService, getTodoByIdService, updateTodoById}  from  "../services/todo.service.js"

export const createTodo = async (req, res) => {
    try {
        const { name, description, status } = req.body;

        const todo = await createTodoService({
            userId: req.user.id,
            name,
            description,
            status
        });

        return res.status(201).json({
            success: true,
            message: "Todo created successfully",
            data: todo
        });

    } catch (error) {
        console.error("Create Todo Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};




export const getAllTodos = async (req, res) => {
    try {

        const result = await getAllTodosService({
            userId: req.user.id,
            ...req.todoQuery
        });

        return res.status(200).json({
            success: true,
            message: "Todos fetched successfully",
            data: result.todos,
            pagination: result.pagination
        });

    } catch (error) {
        console.error("Get All Todos Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};



export const getTodoById = async (req, res) => {
    try {

        const todo = await getTodoByIdService({
            todoId: req.todoId,
            userId: req.user.id
        });

        return res.status(200).json({
            success: true,
            message: "Todo fetched successfully",
            data: todo
        });

    } catch (error) {
        console.error("Get Todo By ID Error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Internal server error"
        });
    }
};



export const updateTodo = async (req, res) => {
    try {
        const todo = await updateTodoById({
            todoId: req.todoId,
            userId: req.user.id,
            name: req.body.name,
            description: req.body.description,
            status: req.body.status
        });

        return res.status(200).json({
            success: true,
            message: "Todo updated successfully",
            data: todo
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};


export const deleteTodo = async (req, res) => {
    try {
        await deleteTodoById({
            todoId: req.todoId,
            userId: req.user.id
        });

        return res.status(200).json({
            success: true,
            message: "Todo deleted successfully"
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};