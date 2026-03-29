const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({

  destination: function (req, file, cb) {

    if (req.body.project_id) {
      cb(null, "uploads/projects/");
    } 
    
    else if (req.body.task_id) {
      cb(null, "uploads/tasks/");
    } 
    
    else {
      cb(null, "uploads/");
    }

  },

  filename: function (req, file, cb) {

    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9);

    cb(null, uniqueName + path.extname(file.originalname));

  }

});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024
  }
});

module.exports = upload;