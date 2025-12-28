const express = require("express");
const app = express();


// console.dir(app);


let port = 3000;
app.listen(port, () => { // listen ek method h

    console.log(`the app is listening on port ${ port }`)
});


// app.use((req, res) => { // use ek method h for the handling of the requests

//     console.log("the response is received ");

// })


app.use((req, res) => {
    console.log("request is received as sucesssfully");
    let code = "<h1>This a list of fruits <ol><li>apple</li><li>orange</li></ol></h2>"
    res.send(code);
})



//### routing


app.get("/", (req, res) => {
    res.send("you are giving the root response to us")
})
app.get("/apple", (req, res) => {
    res.send("you are connected to apple parh ")
})
app.get("/orange", (req, res) => {
    res.send("you are connected to orange path ")
})
app.get("/karanaujla", (req, res) => {
    res.send("you are conncetd to karan aujla pura mahol wavyy");
})