require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

let collection;

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected");

        const db = mongoose.connection.db;
        collection = db.collection('pollCollection');

        app.listen(port, () => {
            console.log("Server is running on port: " + port);
        });
    })
    .catch(err => console.log(err));


// GET: current counts
app.get('/api/votes', async (req, res) => {
    const poll = await collection.findOne({ title: 'delimitation' });
    res.json({
        favour: poll ? poll.favour : 0,
        against: poll ? poll.against : 0
    });
});

// POST: add one vote
app.post('/api/vote', async (req, res) => {
    const option = req.body.option; // "favour" or "against"
    if (option !== 'favour' && option !== 'against') {
        return res.status(400).json({ error: 'Invalid option' });
    }
    const poll = await collection.findOneAndUpdate(
        { title: 'delimitation' },
        { $inc: { [option]: 1 } },
        { upsert: true, returnDocument: 'after' }
    );
    res.json({ favour: poll.favour || 0, against: poll.against || 0 });
});

app.listen(port, () =>{
    console.log(`Server is running on port: ${port}`);
});