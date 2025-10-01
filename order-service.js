const http = require('http');
const url = require('url');

const menu = [
  'Nasi Goreng',
  'Mie Goreng',
  'Mie Rebus',
  'Es Teh',
  'Teh Tawar',
];
const MISSING = 3;

const server = http.createServer((req, res) => {
  const { pathname } = url.parse(req.url);
  let id = pathname.match(/^\/(\d+)$/);

  if (!id) {
    res.statusCode = 400;
    return void res.end('Bad Request');
  }

  id = Number(id[1]);

  if (id === MISSING) {
    res.statusCode = 404;
    return void res.end('Menu not found');
  }

  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({
    id,
    menu: menu[id % menu.length],
  }));
});

server.listen(process.env.PORT || 0, () => {
    const { port } = server.address();
    console.log(`Order service listening on localhost on port: ${port}`);
});