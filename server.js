const express = require('express');
const app = express();
const PORT = 8000;

const rappers = {
   '21 savage': {
      'age': 29,
      'birthName': 'Shayaa Bin Abraham-Joseph',
      'birthDate': 'October 22, 1992',
      'birthLocation': 'London, England',
   },
   'chance the rapper': {
      'age': 30,
      'birthName': 'Chancelor Johnathan Bennett',
      'birthDate': 'April 16, 1993',
      'birthLocation': 'Chicago, Illinois',
   },
   'tupac shakur': {
      'age': 54,
      'birthName': 'Lesane Parish Crooks',
      'birthDate': 'June 16, 1971',
      'birthLocation': 'East Harlem, New York City, New York', 
   },
   'unknown': {
      'birthName': 'Unknown',
      'birthDate': 'Unknown',
      'birthLocation': 'Unknown',
   },
}

app.get('/', (req, res) => {
   res.sendFile(__dirname + '/index.html')
})

app.get('/api/:name', (req, res) => {
   const rapperName = req.params.name.toLowerCase();

   if (rappers[rapperName]) {
      res.json(rappers[rapperName]);
   } else {
      res.json(rappers['unknown']);
   }
})

app.listen(PORT, () => {
   console.log(`Server is running on ${PORT}! Better go catch it!`);
})