const os = require('os');

function getOSInfo() {
  console.log('Платформа:', os.platform());
  console.log('Архитектура:', os.arch());
  console.log('Процессор:', os.cpus()[0].model);
  console.log('Количество ядер:', os.cpus().length);
  console.log('Свободная память:', (os.freemem() / 1024 / 1024 / 1024).toFixed(2), 'GB');
  console.log('Всего памяти:', (os.totalmem() / 1024 / 1024 / 1024).toFixed(2), 'GB');
  console.log('Домашняя директория:', os.homedir());
  console.log('Имя хоста:', os.hostname());
  console.log('Время работы:', (os.uptime() / 3600).toFixed(2), 'часов');
}

function checkMemory(minGB = 4) {
  const freeMemoryGB = os.freemem() / 1024 / 1024 / 1024;
  return freeMemoryGB > minGB;
}

function checkAccess(mode) {
  const allowedModes = ['admin', 'superuser'];
  return allowedModes.includes(mode);
}

module.exports = {
  getOSInfo,
  checkMemory,
  checkAccess
};