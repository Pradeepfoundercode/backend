// without socket inegrate
// import app from "./app.js";
// import pool from "./config/db.js";

// const PORT = process.env.PORT || 5000;

// pool.getConnection()
//     .then((connection) => {
//         console.log("Database connected successfully");
//         connection.release();

//         app.listen(PORT, () => {
//             console.log(`Server running on port ${PORT}`);
//         });
//     })
//     .catch((error) => {
//         console.log("Database connection failed:", error.message);
//     });




//with socket

import http from "http";
import app from "./app.js";
import pool from "./config/db.js";
import { initSocket } from "./config/socket.js";

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO
initSocket(server);

// Check database and start server
pool.getConnection()
    .then((connection) => {
        console.log("Database connected successfully");

        connection.release();

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Database connection failed:", error.message);
        process.exit(1);
    });

