const http = require('http')

let counter = 0;
let requestHandled = false;

const server = http.createServer((req, res) => {

    switch (req.url) {
        case '/':
        case '/courses':
            res.write('FRONT+BACK')
            break;
        case '/students':
            res.write('STUDENTS')
            break;
        default:
            res.write('404 NOT FOUND')
    }
    if (!requestHandled) {
        counter++;
        requestHandled = true;
    } else {
        console.log('Запрос уже был обработан');
        res.write(' IT-KAMASUTRA: ' + counter);
        res.end();
    }

})

server.listen(3003)