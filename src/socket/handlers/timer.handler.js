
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




export const registerTimerHandlers = (io, socket) => {

    let remainingSeconds = 60;

    socket.emit("timer:count", remainingSeconds);

    const timerInterval = setInterval(() => {

        if (remainingSeconds <= 0) {
            remainingSeconds = 60;
        } else {
            remainingSeconds--;
        }

        socket.emit("timer:count", remainingSeconds);

    }, 1000);

    socket.on("disconnect", () => {
        clearInterval(timerInterval);
    });

};

