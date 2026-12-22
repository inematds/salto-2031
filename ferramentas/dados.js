// node ferramentas/dados.js — grava kit/dados.json a partir de guia/assets/salto.js (a fonte dos números)
const fs = require('fs'), path = require('path');
const { DADOS } = require('../guia/assets/salto.js');
fs.writeFileSync(path.join(__dirname, '../kit/dados.json'), JSON.stringify(DADOS, null, 2) + '\n');
console.log('kit/dados.json gravado');
