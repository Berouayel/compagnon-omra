const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const root = path.resolve(__dirname,'..');
const types = {'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8','.png':'image/png','.webmanifest':'application/manifest+json'};

http.createServer((request,response)=>{
  const prefix='/compagnon-omra/';
  const pathname=new URL(request.url,'http://127.0.0.1').pathname;
  if (!pathname.startsWith(prefix)) return response.writeHead(404).end();
  const file=path.resolve(root,pathname.slice(prefix.length)||'index.html');
  if (!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()) {
    return response.writeHead(404).end();
  }
  response.writeHead(200,{'Content-Type': types[path.extname(file)]??'application/octet-stream'});
  fs.createReadStream(file).pipe(response);
}).listen(4173,'127.0.0.1');
