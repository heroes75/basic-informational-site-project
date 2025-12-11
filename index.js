import fs from 'fs'
import http from 'http'

const server = http.createServer((req, res) => {
    // console.log('res:', res.)
    console.log('req:', req.url)
    res.setHeader('content-Type', 'text/html')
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
            res.end()
            return
        }
        res.end(data)
    })
    
})

server.listen(8080, () => {
    console.log('js')
})