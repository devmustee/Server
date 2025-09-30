var http = require('http');
var fs = require('fs');
var url = require('url');

http.createServer(function (request, response) {
  var pathname = url.parse(request.url).pathname;

  console.log("Request for " + pathname + " received.");

  // Default to index.html if root is requested
  var filePath = pathname === '/' ? 'index.html' : pathname.substr(1);

  fs.readFile(filePath, function (err, data) {
    if (err) {
      console.log(err);
      response.writeHead(404, { 'Content-Type': 'text/html' });
      response.write('<h1>404 Not Found</h1>');
    } else {
      response.writeHead(200, { 'Content-Type': 'text/html' });
      response.write(data.toString());
    }
    response.end();
  });
}).listen(8081);

console.log('Server running at http://127.0.0.1:8081/');
