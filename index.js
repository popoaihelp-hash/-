const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'join.wrd.kr',     
  port: 25356,             
  username: 'MC_Moohyun',   
  version: '1.21.1',
  checkTimeout: 60000,
  viewDistance: 'tiny' // 렉을 줄이기 위해 시야를 가장 작게 설정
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
  console.log('연결이 끊어졌어. 5초 뒤에 다시 접속할게!')
  setTimeout(() => {
    process.exit(1)
  }, 5000)
})