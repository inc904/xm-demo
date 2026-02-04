import express from 'express'
import cors from 'cors'
const app = express()
// 处理跨域
app.use(cors())
// 处理请求体中格式为JSON的数据
app.use(express.json())


app.listen(3000, () => {
    console.log('server is running on port 3000')
})



// app.get('/sse', (req, res) => {
//     res.setHeader('Content-Type', 'text/event-stream')
//     // 不缓存
//     res.setHeader('Cache-Control', 'no-cache')
//     // 持久化链接
//     res.setHeader('Connection', 'keep-alive')
//     // 定时器，每秒发送一次数据
//     const timer = setInterval(() => {
//         res.write(`data: ${new Date().toLocaleTimeString()}\n\n`)
//     }, 1000)
// })

app.post('/sse', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream')
    // 不缓存
    res.setHeader('Cache-Control', 'no-cache')
    // 持久化链接
    res.setHeader('Connection', 'keep-alive')
    // 定时器，每秒发送一次数据
    const timer = setInterval(() => {
        res.write(`data: ${new Date().toLocaleTimeString()}\n\n`)
    }, 1000)
})