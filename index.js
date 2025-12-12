import fs from 'fs'
import http from 'http'
import express from 'express'

const app = express()
// const r2 = express()
// const r1 = express()
// const r3 = express()

app.get(['/', '/about', '/contact-me', /\/.+/], (req, res) => {
    // console.log('res:', res.)
    console.log('req:', req.url)
    res.set('content-Type', 'text/html')
    let path = "./pages/"
    switch(req.url) {
        case '/':
            path += 'index.html'
            break
        case '/about':
            path += 'about.html';
            break;
        case '/contact-me':
            path += 'contact-me.html';
            break
        default:
            path += '404.html'
    }
    fs.readFile(path, (err, data) => {
        if(err) {
            console.error(err)
            console.error('cannot read this file')
            res.send()
            return
        }
        res.send(data)
    })
    
})

// r2.get('/about', (req, res) => {
//     res.set('content-type', 'text/html');
//     fs.readFile('./pages/about.html', (err, data) => {
//         if(err) {
//             console.error(err)
//             console.error('cannot read this file')
//             res.send()
//             return
//         }
//         res.send(data)
//     })
// })

// r3.get('/contact-me', (req, res) => {
//     res.set('content-type', 'text/html');
//     fs.readFile('./pages/contact-me.html', (err, data) => {
//         if(err) {
//             console.error(err)
//             console.error('cannot read this file')
//             res.send()
//             return
//         }
//         res.send(data)
//     })
// })

// app.use(r1, r2, r3)
app.listen(8080, (error) => {
    if (error) {
        throw error
    }
    console.log('js')
})