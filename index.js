require('dotenv').config()
const express = require('express')
const cors = require('cors')
const app = express()
const bodyParser = require('body-parser')

// Basic Configuration
const port = process.env.PORT || 3000

app.use(cors())

app.use('/public', express.static(`${process.cwd()}/public`))

app.get('/', function (req, res) {
  res.sendFile(process.cwd() + '/views/index.html')
})

// Your first API endpoint
const urls = {}
let counter = 1

app.use(bodyParser.urlencoded({ extended: false }))

app.post('/api/shorturl', function (req, res) {
  const og_url = req.body.url

  try {
    const parsed = new URL(og_url)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return res.json({ error: 'invalid url' })
    }

    const short_url = counter++
    urls[short_url] = og_url

    res.json({ original_url: og_url, short_url: short_url })
  } catch (error) {
    res.json({ error: 'invalid url' })
  }
})

app.get('/api/shorturl/:id', function (req, res) {
  const id = req.params.id

  const og_url = urls[id]
  if (!og_url) {
    return res.json({ error: 'invalid url' })
  }

  res.redirect(og_url)
})

app.listen(port, function () {
  console.log(`Listening on port ${port}`)
})
