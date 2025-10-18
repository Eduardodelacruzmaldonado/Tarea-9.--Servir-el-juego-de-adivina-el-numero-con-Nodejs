var Http = require('http');
var fs = require('fs');

var server = Http.createServer(function(request, response) {
    if (request.url === '/style.css') {
        fs.readFile('style.css', function(err, data) {
            if (err) {
                response.end("error");
            } else {
                response.writeHead(200, {
                    'Content-Type': 'text/css'
                });
                response.write(data);
                response.end();
            }
        });
    }
    else if (request.url === '/script.js') {
        fs.readFile('script.js', function(err, data) {
            if (err) {
                response.end("error");
            } else {
                response.writeHead(200, {
                    'Content-Type': 'text/javascript'
                });
                response.write(data);
                response.end();
            }
        });
    }
    else {
        fs.readFile('index.html', function(err, data) {
            if (err) {
                console.log(err);
                response.end("error");
            } else {
                console.log(request.url);
                response.writeHead(200, {
                    'content-Type': 'text/html'
                }); // cabecera http
                response.write(data);
                response.end(); // al fin se envia
            }
        });
    }
});   
server.listen(3000, function() {
  console.log('Escuchando conexión en el puerto 3000');
});
