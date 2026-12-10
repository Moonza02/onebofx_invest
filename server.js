const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname,'index.html'));
const port = Number(process.env.PORT || 8080);
http.createServer((req,res)=>{
 const pathname = new URL(req.url,'http://localhost').pathname;
 if(pathname==='/health'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('ok');}
 if(pathname!=='/'&&pathname!=='/index.html'){res.writeHead(404);return res.end('Not found');}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow','Cache-Control':'no-cache'});
 res.end(html);
}).listen(port,'0.0.0.0',()=>console.log('ONEBOFX listening on '+port));
