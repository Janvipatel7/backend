const http = require("http");

const myUrl = require("url");

const myServer = http.createServer((req, res) => {

    if (req.url !== "/favicon.ico") {
        const value = myUrl.parse(req.url, true)
        console.log(value);

        if (req.url == "/") {
            res.end("Welcome Home....")
        } else if (value.pathname === "/about") {
            res.end("About page....")
        } else {
            res.end("Byeee....")
        }
    }
})

const PORT = 7000;
myServer.listen(PORT, () => {
    console.log(`server run on Port : ${PORT}`);
})