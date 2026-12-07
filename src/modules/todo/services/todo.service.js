import { countTodos, createTodoRepository, deleteTodoRepo, findAllTodos, findTodoById, updateTodoRepo,  } from "../repositories/todo.repository.js";

export const createTodoService = async ({
    userId,
    name,
    description,
    status
}) => {

    // Normalize data
    name = name.trim();

    description = description?.trim() || null;

    status = status || "pending";

    // Create Todo
    const todoId = await createTodoRepository({
        userId,
        name,
        description,
        status
    });

    // Get created Todo
    const todo = await findTodoById(todoId, userId);

    return todo;
};




// Get All Todos
export const getAllTodosService = async ({
    userId,
    page,
    limit,
    search,
    status
}) => {

    // Calculate offset
    const offset = (page - 1) * limit;

    // Get todos
    const todos = await findAllTodos({
        userId,
        search,
        status,
        limit,
        offset
    });

    // Get total records
    const total = await countTodos({
        userId,
        search,
        status
    });

    return {
        todos,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        }
    };
};

// Get Todo By ID
export const getTodoByIdService = async ({ todoId, userId }) => {

    const todo = await findTodoById(todoId, userId);

    if (!todo) {
        const error = new Error("Todo not found");
        error.statusCode = 404;
        throw error;
    }

    return todo;
};



export const updateTodoById = async ({
    todoId,
    userId,
    name,
    description,
    status
}) => {
    const existingTodo = await findTodoById(todoId, userId);

    if (!existingTodo) {
        const error = new Error("Todo not found");
        error.statusCode = 404;
        throw error;
    }

    await updateTodoRepo({
        todoId,
        userId,
        name: name.trim(),
        description:
            description === undefined
                ? existingTodo.description
                : description?.trim() || null,
        status: status || existingTodo.status
    });

    return await findTodoById(todoId, userId);
};

export const deleteTodoById = async ({ todoId, userId }) => {
    const deletedRows = await deleteTodoRepo(todoId, userId);

    if (deletedRows === 0) {
        const error = new Error("Todo not found");
        error.statusCode = 404;
        throw error;
    }

    return true;
};