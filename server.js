const express = require('express')
const app = express()
const port = 3000
const path = require('path'); 
let ejs = require('ejs');
let API=require('./src/routes/api.js')
var bodyParser = require('body-parser');


// Put these statements before you define any routes.
app.use(bodyParser.json());
app.use(bodyParser.urlencoded());

// app.use(express.urlencoded({extended:true}))
app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public'))); 

app.use('/api/room',API)

app.set('views',path.join(__dirname,"/src/views"))

app.get('/', (req, res) => {
    console.log('helo')
  // res.sendFile(path.join(__dirname,'src','index.html'))
  res.render('index')
})

app.listen(port,'127.0.0.1', () => {
  console.log(`Example app listening on port ${port}`)
})