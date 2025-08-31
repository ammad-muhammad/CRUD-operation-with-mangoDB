const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const app = express();


const url = 'mongodb+srv://officialmuhammadammad:y0hKZnUmH8SefjPf@clustrer0.9whiqxj.mongodb.net/';
const client = new MongoClient(url);



const dbName = 'CRUD';
const Data = [
  { name: "Ali Khan", email: "ali.khan@example.com", batch: "Batch 13", number: "03001234567" },
  { name: "Sara Ahmed", email: "sara.ahmed@example.com", batch: "Batch 12", number: "03111234567" },
  { name: "Usman Iqbal", email: "usman.iqbal@example.com", batch: "Batch 14", number: "03221234567" },
  { name: "Hina Tariq", email: "hina.tariq@example.com", batch: "Batch 11", number: "03331234567" },
  { name: "Bilal Hussain", email: "bilal.hussain@example.com", batch: "Batch 15", number: "03441234567" },
  { name: "Ayesha Malik", email: "ayesha.malik@example.com", batch: "Batch 13", number: "03551234567" },
  { name: "Hamza Raza", email: "hamza.raza@example.com", batch: "Batch 12", number: "03661234567" },
  { name: "Noor Fatima", email: "noor.fatima@example.com", batch: "Batch 14", number: "03771234567" },
  { name: "Imran Shah", email: "imran.shah@example.com", batch: "Batch 15", number: "03881234567" },
  { name: "Maha Javed", email: "maha.javed@example.com", batch: "Batch 11", number: "03991234567" }
];






app.use('/adduser',async(req,res)=>{
    async function main(){
        await client.connect();
        console.log('Connected successfully to MongoDB server');
        const db = client.db(dbName);
        const collection = db.collection('CrudUsers');  
    //    const insertResult = await collection.insertMany([{  name: "Ali Khan", email: "alikhan@gmail.com", batch: "Batch 13", number: "03001234567"}]);
         const insertResult = await collection.insertMany(Data);
console.log('Inserted documents =>', insertResult);

if(!insertResult){
    return res.status(500).send('Error inserting users');
    }
    res.send({
        message: 'Users added successfully',
        insertResult: insertResult,
    })
    return 'done';
}
main().then(console.log)
.catch(console.error)
.finally(() => client.close());
})


app.use('/deleteuser/:id', async (req, res) => {
    const id= req.params.id;

    async function main() {
        await client.connect();
        console.log('Connected successfully to MongoDB server');
        const db = client.db(dbName);
        const collection = db.collection('CrudUsers');
        const findUser = await collection.findOne({ _id: new ObjectId(id) });
        if (!findUser) {
            return res.status(404).send('User not found');
        }
        const deleteResult = await collection.deleteOne({ _id: new ObjectId(id) });
        console.log('Deleted document =>', deleteResult);
res.send({
    message: 'User deleted successfully',
    deleteResult: deleteResult,
})
    return 'done';
    }   

    main().then(console.log)
    .catch(console.error)
    .finally(() => client.close());

})




app.use('/getuser', async (req, res) => {
    async function main() {

        await client.connect();
        console.log('Connected successfully to MongoDB server');
        const db = client.db(dbName);
        const collection = db.collection('CrudUsers');
        const findResult = await collection.find({}).toArray();
        console.log('Found documents =>', findResult);
       if(!findResult){
        return res.status(404).send('Users not found');
       }
         res.send({
        message: 'Users retrieved successfully',
        users: findResult,
         })
        return 'done';
    }
   main().then(console.log)
   .catch(console.error)
   .finally(() => client.close());
    
});



app.use('/updateuser/:id', async (req, res) =>{
    const id = req.params.id;

    async function main(){
        await client.connect();
        console.log('Connected successfully to MongoDB server');
        const db = client.db(dbName);
        const collection = db.collection('CrudUsers');
        const findUser = await collection.findOne({ _id: new ObjectId(id) });
        if(!findUser){
            return res.status(404).send('User not found');
        }
        const updateDoc =await collection.updateOne({ _id: new ObjectId(id) }, { $set: { name: "Imran Shah khanzada", email: "ImranShahKhanzada@gmail.com", batch: "Batch 16"} });
        console.log('Updated document =>', updateDoc);
        if(!updateDoc){
            return res.status(500).send('Error updating user');
        }
        res.send({
            message: 'User updated successfully',
            updateDoc: updateDoc,
        })
        return 'done';

    }
    main().then(console.log)
    .catch(console.error)
    .finally(() => client.close());


})
   


app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});