const { serialport, ReadlineParser } = require('serialport');


const port = new SerialPort ({ path : 'COM3', baudRate : 9600});
const parser = port.pipe(new ReadlineParser({ delimiter: '\r\n' }));
port.on('erreur', err => console.log(err.message));


parser.on('data', async ligne => {
	console.log('Arduino:', ligne);
	try {
await fetch('http://localhost:3000/register', {
      		method: 'POST',
     		 headers: { 'Content-Type': 'application/json' },
      		body: JSON.stringify({ mesure: ligne })
    });
  } catch (e) {
    console.log('Serveur injoignable');
  }
});
