const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const nodemailer = require("nodemailer")
require('dotenv').config()

const History = require("./History")

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URL)
    .then(function () {
        console.log("Connected to DB...")
    })
    .catch(function () {
        console.log("DB Connection Failed")
    })

app.post("/sendemail", async function (req, res) {
    const { msg, emailList, subject } = req.body
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_PASS
            }
        });
        for (let i = 0; i < emailList.length; i++) {
            try {
                await transporter.sendMail({
                    from: process.env.GMAIL_USER,
                    to: emailList[i],
                    subject: subject,
                    text: msg
                });
                console.log(`Success: Sent to ${emailList[i]}`);
            } catch (mailError) {
                console.log(`Failed: not send to ${emailList[i]}`);
            }
        }

        await History.create({ subject, message: msg, recipients: emailList })
        res.send(true)
    } catch (error) {
        console.log(error)
        res.send(false)
    }
});

app.get("/history", async function (req, res) {
    try {
        const data = await History.find();
        res.json(data)
    } catch (err) {
        res.status(500).send(err)
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT,"0.0.0.0", function () {
    console.log(`Server started on ${PORT}...`)
})