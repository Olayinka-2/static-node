const express = require('express');
const app = express();

app.get('/', (req, res) => {
   res.sendFile('/index.html', {root: __dirname});
})
app.get('/contact-me', (req, res) => {
   res.sendFile('/contact-me.html', {root: __dirname});
})
app.get('/contact', (req, res) => {
   res.redirect('/contact-me');
})
app.get('/about', (req, res) => {
   res.sendFile('/about.html', {root: __dirname});
})
app.use((req, res) => {
   res.status(404).sendFile('/404.html', {root: __dirname});
});

app.listen(3000, (err) => {
   if(err) {
      throw err;
   }
   console.log('Server is up and running');
})