const os = require('os');
const user = os.userInfo();
console.log(user);
const currentOS = {
  name: os.type(),
  version: os.release(),
  architecture: os.arch(),
  totalmem: os.totalmem(),
  freeMemory: os.freemem(),
  uptime: os.uptime()
}
console.log(currentOS);
