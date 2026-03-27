const express = require('express');

const mongoose = require('mongoose');
const app = express();

const Product = require('./models/Product');
mongoose.connect('mongodb://127.0.0.1:27017/productsDB')
   .then(() => console.log('Connexion à MongoDB réussie !'))
   .catch((error) => console.log('Connexion à MongoDB échouée !', error));


app.use(express.json());// pour intercepter les requete json et les transformer en objet js

app.use((req, res, next) => {
   res.setHeader('Access-Control-Allow-Origin', '*');
   res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
   res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
   next();
});


// 3-ajouter un produit
app.post('/api/products', (req, res, next) => {
   delete req.body._id;
   const product = new Product({
      // name: req.body.name,
      // description: req.body.description,
      // price: req.body.price,
      // inStock: req.body.inStock,
      // imageUrl: req.body.imageUrl,
      ...req.body
   });
   product.save()
      .then(product => res.status(201).json({ product }))
      .catch(error => res.status(400).json({ error }));
});
// pour modifier un produit ou mettre a jour un produit
app.put('/api/products/:id', (req, res, next) => {
   Product.updateOne({ _id: req.params.id }, { ...req.body, _id: req.params.id }) //id crospont a lui du parametre d'url
      .then(() => res.status(200).json({ message: 'Modified!' }))
      .catch(error => res.status(400).json({ error }));
});

// pour supprimer un produit
app.delete('/api/products/:id', (req, res, next) => {
   Product.deleteOne({ _id: req.params.id })
      .then(() => res.status(200).json({ message: ' Deleted!' }))
      .catch(error => res.status(400).json({ error }));
});
//2- pour recuperer un produit par son id
app.get('/api/products/:id', (req, res, next) => {
   Product.findOne({ _id: req.params.id })
      .then(product => res.status(200).json({ product }))
      .catch(error => res.status(404).json({ error }));
});
// cree un midelwar 
// 1-pour recuperer tous les produits
app.get('/api/products', (req, res, next) => {
   Product.find()
      .then(products => res.status(200).json({ products }))
      .catch(error => res.status(400).json({ error }));
});


module.exports = app;