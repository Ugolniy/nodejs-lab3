const fs = require('fs');
fs.writeFileSync('data.txt', 'Привет\nМир\nСалам\nВорлд\nПока\n');
console.log('1. Файл создан: data.txt\n');

const { Transform } = require('stream');

class AddNumbers extends Transform {
    constructor() {
        super();
        this.lineNumber = 1;
    }
    
    _transform(chunk, encoding, callback) {
        const lines = chunk.toString().split('\n');
        const numbered = lines.map(line => {
            if (line) {
                return `${this.lineNumber++}. ${line}`;
            }
            return line;
        });
        this.push(numbered.join('\n'));
        callback();
    }
}
console.log('2. Собираем цепочку:');
console.log('Читаем файл');
console.log('Добавляем номера строк');
console.log('Сохраняем в новый файл\n');

const читать = fs.createReadStream('data.txt', 'utf8');
const нумеровать = new AddNumbers();
const писать = fs.createWriteStream('numbered.txt');

читать.pipe(нумеровать).pipe(писать);

писать.on('finish', () => {
    console.log('3. Результат:');
    console.log('Файл с номерами создан: numbered.txt\n');
    
    const результат = fs.readFileSync('numbered.txt', 'utf8');
    console.log('Содержимое:');
    console.log(результат);
    
    fs.unlinkSync('data.txt');
    fs.unlinkSync('numbered.txt');
    console.log('\nВременные файлы удалены');
});