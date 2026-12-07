export const validateCreateTodo = (req, res, next) => {
    const { name, description, status } = req.body;

    // Name validation
    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Todo name is required"
        });
    }

    if (name.trim().length > 100) {
        return res.status(400).json({
            success: false,
            message: "Todo name cannot exceed 100 characters"
        });
    }

    // Description validation
    if (
        description !== undefined &&
        description !== null &&
        typeof description !== "string"
    ) {
        return res.status(400).json({
            success: false,
            message: "Description must be a string"
        });
    }

    // Status validation
    if (
        status !== undefined &&
        !["pending", "completed"].includes(status)
    ) {
        return res.status(400).json({
            success: false,
            message: "Status must be pending or completed"
        });
    }

    next();
};


// Validate Get All Todos
export const validateGetAllTodos = (req, res, next) => {

    const { page = "1", limit = "10", search = "", status = "all" } = req.query;

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (
        !Number.isInteger(pageNumber) ||
        pageNumber < 1
    ) {
        return res.status(400).json({
            success: false,
            message: "Page must be a positive integer"
        });
    }

    if (
        !Number.isInteger(limitNumber) ||
        limitNumber < 1 ||
        limitNumber > 100
    ) {
        return res.status(400).json({
            success: false,
            message: "Limit must be between 1 and 100"
        });
    }

    if (typeof search !== "string" || search.length > 100) {
        return res.status(400).json({
            success: false,
            message: "Search must be a string with maximum 100 characters"
        });
    }

    if (
        !["all", "pending", "completed"].includes(status)
    ) {
        return res.status(400).json({
            success: false,
            message: "Status must be all, pending or completed"
        });
    }

    req.todoQuery = {
        page: pageNumber,
        limit: limitNumber,
        search: search.trim(),
        status: status === "all" ? "" : status
    };

    next();
};


// Validate Get Todo By ID
export const validateTodoId = (req, res, next) => {

    const todoId = Number(req.params.id);

    if (
        !Number.isSafeInteger(todoId) ||
        todoId < 1
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid Todo ID"
        });
    }

    req.todoId = todoId;

    next();
};


export const validateUpdateTodo = (req, res, next) => {
    const { name, description, status } = req.body;

    const todoId = Number(req.params.id);

    if (!Number.isSafeInteger(todoId) || todoId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid todo ID"
        });
    }

    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Todo name is required"
        });
    }

    if (name.trim().length > 100) {
        return res.status(400).json({
            success: false,
            message: "Todo name cannot exceed 100 characters"
        });
    }

    if (
        description !== undefined &&
        description !== null &&
        typeof description !== "string"
    ) {
        return res.status(400).json({
            success: false,
            message: "Description must be a string"
        });
    }

    if (
        status !== undefined &&
        !["pending", "completed"].includes(status)
    ) {
        return res.status(400).json({
            success: false,
            message: "Status must be pending or completed"
        });
    }

    req.todoId = todoId;
    next();
};



export const validateDeleteTodo = (req, res, next) => {
    const todoId = Number(req.params.id);

    if (!Number.isSafeInteger(todoId) || todoId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid todo ID"
        });
    }

    req.todoId = todoId;

    next();
};