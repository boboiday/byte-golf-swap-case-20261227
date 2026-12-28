const fs = require('fs')
const name = fs.readdirSync('/input')[0]
const bytes = fs.readFileSync('/input/' + name)
for (let i = 0; i < bytes.length; i++) {
  const byte = bytes[i]
  if (byte >= 65 && byte <= 90) bytes[i] = byte + 32
  else if (byte >= 97 && byte <= 122) bytes[i] = byte - 32
}
fs.writeFileSync('/output/' + name.replace(/\.in$/, '.out'), bytes)
