// define a fn named apiresponse which acceots the status value
// if status value equals to 200 return "success"
// if status value equals to 404 return "page not found"
// if status value equals to 500 return "server error"
// if any value return "server crashed"


function apiresponse(status){

    if (status == 200){

        console.log("success")
    }

    else if (status == 404){

        console.log("page not found")
    }

    else if (status == 500){

        console.log("server error")
    }

    else{

        console.log("server crashed")
    }
}

apiresponse(200)