const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/product.model.js');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.post('/api/products', async (req, res) => {
    try{
        const product = await Product.create(req.body)
        res.status(200).json(product)
    }catch(error){
        res.status(500).json({ message: "Server Error"})
    }
})

app.get('/api/products', async (req, res) => {
    try{
        const product = await Product.find()
        res.status(200).json({message: "Success", product})
    }catch(error){
        res.status(500).json({message: "Server Error"})
    }
})

app.get('/api/products/:id', async (req, res) => {
    try{
        const { id } = req.params
        const product = await Product.findById(id)
        res.status(200).json(product)
    }catch(error){
        res.status(500).json({message: "Server Error"})
    }
})

app.put('/api/products/:id', async (req, res) => {
    try{
        const {id} = req.params
        const UpdateProduct = await Product.findByIdAndUpdate(id, req.body)
        res.status(200).json({message: "Success", UpdateProduct})
        if(!UpdateProduct){
            return res.status(404).json({message: "Product not found"})
        }else{
            res.status(200).json({message: "Product Updated"})
        }

    }catch(error){{
        res.status(500).json({message: "Server Error"})
    }}
})


app.delete('/api/products/:id', async (req, res) => {
    try{
        const {id} = req.params

        const deleteProduct = await Product.findByIdAndDelete(id)

        if(!deleteProduct){
            res.status(404).json({message: "Product not found"})
        }
        else{
            res.status(200).json({message: "Product Deleted"})
        }

    }catch(error){
        res.status(500).strictContentLength({message : "Server Error"})
    }
})


app.listen(process.env.PORT ||  3000, () => {
    console.log('Server is running on http://localhost:3000');
})

mongoose.connect('mongodb+srv://jovincentabijero32_db_user:jmtXy4aOgSNpSzvM@backenddb.cmfxxie.mongodb.net/?retryWrites=true&w=majority&appName=BackendDB')
.then( () => {
    console.log('Connected to MongoDB');
})
.catch( (error) => {
    console.log('Failed to connect to MongoDB', error);
})
