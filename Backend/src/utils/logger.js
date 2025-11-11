const info = (...props) => {
    if (process.env.NODE_ENV !== "TEST" || DEBUG_LOG === "ON") {
        console.log(...props);
    }
}

const error = (...props) => {
    if (process.env.NODE_ENV !== "TEST" || DEBUG_LOG === "ON") {
        console.log(...props);
    }
}

export default {
    info,
    error
}