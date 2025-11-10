
const fortunes = require('./fortunes.json')

function getFortune() {
    const fortune = fortunes[Math.floor(Math.random() * fortunes.length)]
    return fortune
}

module.exports = {getFortune}

