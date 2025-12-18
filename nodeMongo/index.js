let mongoClient = require("mongodb").MongoClient;

let uri = "mongodb+srv://practicedb-user:practicedb-pass@cluster0.t51meko.mongodb.net/?appName=Cluster0"
mongoClient.connect(uri , function(error){
    if (error) {
        console.log("db connection error")

    } else {
        console.log("db connection success")

    }

})


