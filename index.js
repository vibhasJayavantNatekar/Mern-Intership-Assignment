const express = require('express')

const mongoose = require('mongoose')

const app = express()

let port = process.env.port || 5000



app.use(express.json())

mongoose.connect("mongodb://localhost:27017/vibhas").then(()=>{console.log("Databse connected")}).catch((err)=>{console.log(err)})


const userSchema = mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    position:{type:String,required:true}
})

const User = mongoose.model("user",userSchema)

app.get('/' , async function(req , res){
    try {

        const users = await  User.find({})

        res.status(200).json(users)
    } catch (error) {
        
    }
})

app.get('/:id' , async function (req ,res) {

    const {id} = req.params

    try{
        const user = await User.findById(id)

        res.status(200).json( user)

    }catch(err){

        res.status(500),express.json({message : err})

    }
    
})



app.post('/' , async function(req ,res){
   
    const {name , email , password , position} = req.body

    try {
          
        const user = await User.create({name,email,password,position})
        res.status(200).json({message : "User created successfully"})
    } catch (error) {

        res.status(500).json({message : error})
        
    }
})


app.put('/:id' , async function(req , res){

    const {id} = req.params

    const {name, email ,password,position} = req.body

    try {
        const user = await User.findByIdAndUpdate(id ,{name,email,password,position})

        res.status(200).json({message : "Update Successfully ..."})

    } catch (error) {

        res.status(500).json({message :error})
        
    }
})

app.delete('/:id' , async function(req,res){
    const {id} =req.params

    try {
          await User.findByIdAndDelete(id)

        res.status(200).json({message : "Deleted Successfuly"})
    } catch (error) {
        
    }
})


app.listen(port ,function(){
    console.log(`You are starting at http://localhost:${port}`)
})

