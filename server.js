const path = require("path")
const fs = require("fs")

require("dotenv").config()
const express = require("express")
const { MongoClient, ObjectId } = require("mongodb")

const app = express()
app.use(express.json())

let db
MongoClient.connect(process.env.MONGO_URI)
    .then(client => {
        db = client.db("Tutoring")
        console.log("Connected")
    })
    .catch(err => console.error(err))

app.use((req, res, next) => {
    console.log(new Date().toISOString() + " " + req.method + " " + req.url)
    next()
})

app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*")
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS")
    res.setHeader("Access-Control-Allow-Headers", "Content-Type")
    next()
})

app.use("/images", (req, res, next) => {
    const filePath = path.join(__dirname, "images", req.url)
    fs.access(filePath, fs.constants.F_OK, err => {
        if (err) {
            return res.status(404).json({ error: "Image not found" })
        }
        res.sendFile(filePath)
    })
})

app.get("/lessons", (req,res) => {
    db.collection("lesson").find({}).toArray()
        .then(lessons => res.json(lessons))
        .catch(err => res.status(500).json ({ error: err.message}))
})

app.post("/orders", (req, res) => {
    db.collection("order").insertOne(req.body)       
        .then(result => res.json({ message: "Order was succesfully saved", id: result.insertedId }))
        .catch(err => res.status(500).json({ error: err.message }))
})

app.put("/lessons/:id", (req, res) => {
    db.collection("lesson").updateOne(
        { id: Number(req.params.id) },
        { $set: req.body }
    )
    .then(result => res.json({ message: "Lesson Updated" , modified: result.modifiedCount }))
    .catch(err => res.status(500).json({ error: err.message }))
})

app.get("/enrolment/:lessonid", (req, res) => {
    const id = Number(req.params.lessonid)
    db.collection("order").find({lessonIDs: id}).toArray()
        .then(orders => {
            let count = 0
            orders.forEach(order => {
                order.lessonIDs.forEach(lessonId => {
                    if (lessonId === id) count++
                })
            })
            res.json({lessonId: id, enrolment: count})
        })
        .catch(err => res.status(500).json({error: err.message}))
})

app.get("/search", (req, res) => {
    const q = (req.query.q || "").toLowerCase()
    db.collection("lesson").find({}).toArray()
        .then(lessons => {
            const results = lessons.filter(lesson =>
                lesson.subject.toLowerCase().includes(q) ||
                lesson.location.toLowerCase().includes(q) ||
                String(lesson.price).includes(q) ||
                String(lesson.space).includes(q)
            )
            res.json(results)
        })
        .catch(err => res.status(500).json({ error: err.message}))
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log("Server running on port " + PORT))