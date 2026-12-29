const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'join.wrd.kr:25356', // 예: 'play.myserver.com 또는 '123.45.67.89'
  port: 25356,             // 포트 번호 (보통 25565야)
  username: 'AFKBOT',   // 마인크래프트 닉네임 (정품 계정 또는 크랙 서버 닉네임)
  version: false           // 버전을 자동으로 찾아줘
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