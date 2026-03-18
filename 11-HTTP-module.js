const http = require('http');
const server = http.createServer((req,res)=>{

 if(req.url === '/'){
  res.end('welcome to my node App home page!')
 }
 if(req.url === '/about'){
  res.end('this is our story so far!')
 }
 else{
   res.end(
     `
 <h1>Oops!</h1>
 <p>the url link is not available </p>
 <a href="/">Go back home</a>`
   )
 }


// console.log(req)

// res.write('welcome to my node App server!')
// res.end()

})

server.listen(5000)