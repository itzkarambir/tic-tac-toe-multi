const express = require('express')
const router = express.Router()
const mongoose = require('mongoose')
const app = express()
var bodyParser = require('body-parser');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));

function getBody(data){
    let k=Object.keys(data)
    return JSON.parse(k[0])
}
function ranTurn() {

    return Math.random() > .5 ? 1 : 0
}
mongoose.connect('mongodb://127.0.0.1:27017/TICTACTOE');
const roomSchema = new mongoose.Schema({
    roomId: Number,
    host: String,
    ready: { type: Boolean, default: false },
    ready1: { type: Boolean, default: false },
    ready2: { type: Boolean, default: false },
    gameState: { type: Array, default: [2, 2, 2, 2, 2, 2, 2, 2, 2] },
    totalGames: { type: Number, default: 0 },
    total:{type:Number,default:0},
    wins: { type: Number, default: 0 },
    turn: Number,
    opponent: { type: String, default: null },
})
const Room = mongoose.model('Room', roomSchema)



router.get('/', async (req, res) => {
    let data = await Room.find({})
    res.json(data)
})
router.post('/', async (req, res) => {
    let data=getBody(req.body)  
    await Room.insertOne(data)
    res.json({status:"ok"})
})
// define the about route
router.get('/:id',async (req,res)=>{
    let data=await Room.findOne({roomId:req.params.id})
    if(data!=null){
        return res.json(data)
    }
    else{
        res.send(null)
    }
})
router.patch('/:id',async (req,res)=>{
    let data=await Room.findOne({roomId:req.params.id})
    let body=getBody(req.body)
    console.log(req.body)
    if(data!=null){
        await Room.updateOne({roomId:req.params.id}, { $set: body } )
        res.json({status:"done"})
    }
    else{
        res.send(null)
    }
})
router.delete('/:id',async (req,res)=>{
    let data=await Room.findOne({roomId:req.params.id})
    if(data!=null){
        await Room.deleteOne({roomId:req.params.id} )
        res.json({status:"done"})
    }
    else{
        res.send(null)
    }
})

module.exports = router