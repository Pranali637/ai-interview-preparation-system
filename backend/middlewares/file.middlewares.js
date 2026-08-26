const multer=require("multer")

const upload=multer({
    storage:multer.memoryStorage(),//that code creates a Multer middleware that accepts uploaded files, keeps them temporarily in memory instead of saving them to disk, and rejects files larger than 3 MB
    limits:{
        fileSize:3*1024*1024  //3mb
    }
})

module.exports=upload