const express = require('express');
const path = require('path')

const port = process.env.PORT || 3000;

const app = express();
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, './views'));
// app.use(express.static(path.join(__dirname, '../javascript')));

app.listen(port, () => {
    console.log(`Server is up on port ${port}`);
})

app.get('/', (req, res) => {
    res.render('index');
})
