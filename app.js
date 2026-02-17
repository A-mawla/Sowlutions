const express = require('express');
const path = require('path');
const app = express();


const path = require('path')
app.use('/static', express.static(path.join(__dirname, 'public')))




app.use((err, req, res, next) => {
    const { statusCode = 500 } = err;
    if (!err.message) err.message = 'something went wrong'
    // res.status(statusCode).send(message);
    res.status(statusCode).render('404', { err });
})



app.listen(3000, () => {
    console.log(`Server running on http://localhost:3000`);
});