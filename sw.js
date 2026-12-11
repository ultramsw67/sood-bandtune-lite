// 옛 주소(sood-bandtune-lite)의 서비스워커를 스스로 지우는 판. 새 주소: /sood-band-tuner/
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    // 같은 주소(ultramsw67.github.io)의 다른 수드 앱 저장분은 건드리지 않는다
    await Promise.all(keys.filter((key) => key.includes('/sood-bandtune-lite/')).map((key) => caches.delete(key)))
    await self.registration.unregister()
    const clients = await self.clients.matchAll({ type: 'window' })
    for (const client of clients) client.navigate('https://ultramsw67.github.io/sood-band-tuner/')
  })())
})
