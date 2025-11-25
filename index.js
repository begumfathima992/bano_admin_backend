import express from 'express'

const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// app.use("/product",)
app.use("/welcome", (req, res) => {
    return res.status(200).json({ message: "Welcome, success", })
})

app.listen(process.env.PORT || 2000, () => {
    console.log("listening server")
})