const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'join.wrd.kr',     // 여기는 포트 빼고 주소만!
  port: 25356,             // 포트는 여기에 숫자로만!
  username: 'AFKBOT',   
  version: false           
})

bot.on('spawn', () => {
  console.log('봇이 서버에 성공적으로 접속했어!')
})

bot.on('chat', (username, message) => {
  if (username === bot.username) return
  console.log(`${username}: ${message}`)
})

bot.on('error', (err) => console.log('에러 발생:', err))
bot.on('end', () => {
  console.log('연결이 끊어졌어. 다시 접속할게!')
  setTimeout(() => {
    // 재접속 로직 필요시 추가
  }, 5000)
})