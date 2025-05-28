require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

//middleware
app.use(cors());
app.use(express.json());


const uri = `mongodb+srv://${process.env.DB_UserName}:${process.env.DB_Password}@cluster0.pcc1stx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;


// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        //await client.connect();

        const plantCollection = client.db("plantDB").collection("plants");

        app.get('/addplant', async(req, res) =>{
            const result = await plantCollection.find().toArray();
            res.send(result);
        })

        //targeted plant find by id for view details
        app.get('/addplant/:id', async(req, res) =>{
            const id = req.params.id;
            const query = { _id: new ObjectId(id)}
            const result = await plantCollection.findOne(query);
            res.send(result);
        })

        app.post('/addplant', async(req, res) =>{
            const newPlant = req.body;
            //console.log(newPlant);
            const result = await plantCollection.insertOne(newPlant);
            res.send(result);
        })

        app.put('/addplant/:id', async(req, res) =>{
            const id = req.params.id;
            const filter = { _id: new ObjectId(id)};
            const options = {upsert: true};
            const updatedPlant = req.body;
            const updatedDoc = {
                $set: updatedPlant
            }

            // const updatedDoc = {
            //     $set: {
            //         name: updatedDoc.name,
            //         email: updatedDoc.email
 
            //     }
            // }

            const result = await plantCollection.updateOne(filter, updatedDoc, options); // need this serial maintain
            res.send(result);
        })

        app.delete('/addplant/:id', async(req, res) =>{
            const id = req.params.id;
            const query = {_id: new ObjectId(id)}
            const result = await plantCollection.deleteOne(query);
            res.send(result);
        })
        // Send a ping to confirm a successful connection
        //await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        //await client.close();
    }
}
run().catch(console.dir);


app.get('/', (req, res) => {
    res.send('gardening server side update')
});

app.listen(port, () => {
    console.log(`gardening server is running on port ${port}`);
})