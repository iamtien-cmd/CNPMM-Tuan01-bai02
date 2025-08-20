const db = require('../models/index'); //import database
const CRUDService = require('../services/CRUDService'); //import service

// export ra object
module.exports.getHomePage = async function getHomePage(req, res) {
    //return res.send('Nguyễn Hữu Trung');
    try {
        let data = await db.User.findAll(); //lấy dữ liệu từ models/index
        console.log('------------------');
        console.log(data);
        console.log('------------------');
        return res.render('crud.ejs', {
            data: JSON.stringify(data) //trả dữ liệu qua data
        });
    } catch (e) {
        console.log(e);
    }
}

module.exports.getAboutPage = function getAboutPage(req, res) {
    return res.render('test/about.ejs')
}
//hàm CRUD
module.exports.getCRUD = function getCRUD(req, res) {
    return res.render('crud.ejs');
}

//hàm findAll CRUD
module.exports.getFindAllCRUD = async function getFindAllCRUD(req, res) {
    let data = await CRUDService.getAllUser();
    // console.log('------------------');
    // console.log(data);
    // console.log('------------------');
    //return res.send('Findall crud to server');
    return res.render('findAllUser.ejs', {
        datalist: data
    }); //gọi view và truyền dữ liệu ra view
}

//hàm post CRUD
module.exports.postCRUD = async function postCRUD(req, res) { //dùng async để xử lý bất đồng bộ
    let message = await CRUDService.createNewUser(req.body); //gọi service
    //console.log(req.body);//lấy thông tin body của http request
    console.log(message);
    return res.send('Post crud to server');
}

//hàm lấy dữ liệu để edit
module.exports.getEditCRUD = async function getEditCRUD(req, res) {
    let userId = req.query.id;
    if(userId){ //check id
        let userData = await CRUDService.getUserInfoById(userId);
        
        // console.log('------------------');
        // console.log(userData);
        // console.log('------------------');
        return res.render('updateUser.ejs', {
            data: userData
        });
    }else{
        return res.send('Không lấy được id');
    }
    // console.log(req.query.id);
}

module.exports.putCRUD = async function putCRUD(req, res) {
    let data = req.body;
    let data1 = await CRUDService.updateUser(data);//update rồi hiển thị lại danh sách user
    let dataList = await CRUDService.getAllUser();//hiển thị danh sách user
    return res.render('findAllUser.ejs',{
        datalist: dataList
    });
    //return res.send('update thành công');
}
module.exports.deleteCRUD = async function deleteCRUD(req, res) {
    let id = req.query.id; //ví dụ trên view ?id=1
    if(id){
        await CRUDService.deleteUserById(id);
        return res.send('Deleted!!!!!!!!!!!!');
    }else{
        return res.send('Not find user')
    }
}
