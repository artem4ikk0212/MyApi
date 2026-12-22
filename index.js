let http = require('http');
let fs = require('fs');
let path = require('path');
let url = require('url');
let dataPath = path.join(__dirname, 'data');

const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/joke') {
        getallJokes(req, res);
    }
    else if (req.method === 'POST' && req.url === '/joke') {
       addJoke(req, res);
    }
    else if (req.url.startsWith('/like')) {
        like(req, res);
    }
        else if (req.url.startsWith('/dislike')) {
        dislike(req, res);
    }
    else{
        
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
    }
    
})

server.listen(3000);
function getallJokes(req, res) {
    let dir = fs.readdirSync(dataPath);
    let allJokes = [];
    dir.forEach(file => {
        let filePath = path.join(dataPath, file);
        let jokeData = fs.readFileSync(filePath, 'utf8');
        let joke = JSON.parse(jokeData);
        allJokes.push(joke);
    });
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(allJokes));
}
function addJoke(req, res) {
 let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            let joke = JSON.parse(body);
            joke.likes = 0;
            joke.dislikes = 0;
            let files = fs.readdirSync(dataPath);
            let newId = files.length;
            let newFilePath = path.join(dataPath, `${newId}.json`);
            fs.writeFileSync(newFilePath, JSON.stringify(joke));
            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Joke added successfully', id: newId }));
        });
}
function like(req, res) {
   
    const params = url.parse(req.url, true).query;
    let id = params.id;
    console.log(id);
    if(id)
    {
        let filePath = path.join(dataPath, `${id}.json`);
        let fileData = fs.readFileSync(filePath, 'utf8');
        let joke = JSON.parse(fileData);
        joke.likes += 1;
        fs.writeFileSync(filePath, JSON.stringify(joke));
        res.writeHead(200, { 'Content-Type': 'application/json' });
        
    }
    res.end();
    
}
function dislike(req, res) {
   
    const params = url.parse(req.url, true).query;
    let id = params.id;
  
    if(id)
    {
        let filePath = path.join(dataPath, `${id}.json`);
        let fileData = fs.readFileSync(filePath, 'utf8');
        let joke = JSON.parse(fileData);
        joke.dislikes += 1;
        fs.writeFileSync(filePath, JSON.stringify(joke));
        res.writeHead(200, { 'Content-Type': 'application/json' });
        
    }
    res.end();
    
}
