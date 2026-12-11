const buffer = require('buffer')

if (typeof buffer.SlowBuffer === 'undefined') {
    buffer.SlowBuffer = buffer.Buffer
}

const postRouter = require('../routes/posts')
const userRouter = require('../routes/users')
const express = require('express');
const cors = require('cors')
const fileUpload = require('express-fileupload')

const app = express()
app.use(express.json())
app.use(fileUpload())
app.use(cors())
app.use('/api/posts', postRouter)
app.use('/api/users', userRouter)

if (require.main === module) {
  const port = process.env.PORT || 3000
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`)
  })
}

module.exports = app;