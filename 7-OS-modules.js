const names = require('./4-names')
const sayHi = require('./3-utils')
const data = require('./5-alternative-flavor')
require('./6-mind-grenade')


// sayHi(names.peter)
// sayHi(names.john)
// sayHi('Susan')
// console.log(data.items)

const OS = require('os')

const user = OS.userInfo()
const upTime = OS.uptime()
console.log(user)
console.log(upTime)

const currentOS = {
  name: OS.type(),
  release: OS.release(),
  totalMem: OS.totalmem(),
  freeMem: OS.freemem()
}

console.log(currentOS)