
// export const registerTimerHandlers = (io, socket) => {

//     let timerInterval = null;

//     socket.on("timer:start", () => {

//         let remainingSeconds = 60;

//         // Clear previous timer
//         if (timerInterval) {
//             clearInterval(timerInterval);
//         }

//         // Send countdown every second
//         timerInterval = setInterval(() => {

//             socket.emit("timer:count", remainingSeconds);

//             remainingSeconds--;

//             if (remainingSeconds < 0) {
//                 clearInterval(timerInterval);
//                 timerInterval = null;
//             }

//         }, 1000);

//     });

//     socket.on("disconnect", () => {

//         if (timerInterval) {
//             clearInterval(timerInterval);
//             timerInterval = null;
//         }

//     });
// };







let remainingSeconds = 60;
let timerInterval = null;

export const registerTimerHandlers = (io, socket) => {

    // Start global timer only once
    if (!timerInterval) {

        timerInterval = setInterval(() => {

            remainingSeconds--;

            if (remainingSeconds < 0) {
                remainingSeconds = 60;
            }

            // Send timer to all connected users
            io.emit("timer:count", remainingSeconds);

        }, 1000);

    }

    // Send current timer to newly connected user
    socket.emit("timer:count", remainingSeconds);

};




