const express = require('express')
const dotenv = require('dotenv')
const { MongoClient, ObjectId } = require('mongodb');
const cors = require('cors')

dotenv.config()

const url = process.env.MONGODB_URI;
const client = new MongoClient(url);

const dbName = 'passop';
const app = express()
const port = 3000

app.use(express.json())
app.use(cors())

let db;

async function startServer() {
  try {
    await client.connect();
    console.log("MongoDB Connected");

    db = client.db(dbName);

    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`)
    });

  } catch (err) {
    console.error(err);
  }
}

startServer();

// GET
app.get('/', async (req, res) => {
    const data = await db.collection('passwords').find({}).toArray();
    res.json(data)
})

// POST
app.post('/', async (req, res) => {
    const result = await db.collection('passwords').insertOne(req.body);
    res.json({ success: true, result })
})

// DELETE
app.delete('/', async (req, res) => {
    const result = await db.collection('passwords').deleteOne({
        _id: new ObjectId(req.body._id)
    });
    res.json({ success: true, result })
})