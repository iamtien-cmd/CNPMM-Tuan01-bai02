const express = require("express"); //nạp express
const bodyParser = require("body-parser"); //nạp body-parser lấy tham số từ client /user?id=7
const viewEngine = require("./config/viewEngine"); //nạp viewEngine
const initWebRoutes = require("./route/web"); //nạp file web từ Route
const connectDB = require("./config/configdb");
require('dotenv').config(); //gọi hàm config của dotenv để chạy lệnh process.env.PORT

let app = express();

//config app
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }))
viewEngine(app);
initWebRoutes(app);
connectDB();

let port = process.env.PORT || 6969; //tạo tham số port lấy từ .env
//Port === undefined => port = 6969
//chạy server
app.listen(port, () => {
    //callback
    console.log("Backend Nodejs is runing on the port : " + port)
})
