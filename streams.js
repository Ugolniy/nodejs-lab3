const fs = require('fs');
console.log('1. Создаем файл example.txt');
fs.writeFileSync('example.txt', 'Первая строка\nВторая строка\nТретья строка\n');
console.log('Файл создан\n');
console.log('2. Читаем файл(весь сразу):');
const wholeFile = fs.readFileSync('example.txt', 'utf8');
console.log('Весь файл:', wholeFile);
console.log('Размер:', wholeFile.length, 'символов\n');
console.log('3. Читаем файл(по частям):');
const readStream = fs.createReadStream('example.txt', 'utf8');
readStream.on('data', (chunk) => {
    console.log(`Получили часть: "${chunk.trim()}"`);
    console.log(`Размер части: ${chunk.length} символов`);
});
readStream.on('end', () => {
    console.log('Чтение завершено!\n');
    copyWithPipe();
});
readStream.on('error', (err) => {
    console.log('Ошибка:', err.message);
});
function copyWithPipe() {
    console.log('4. Копируем файл с помощью pipe:');
    const source = fs.createReadStream('example.txt');
    const destination = fs.createWriteStream('example_copy.txt');
    source.pipe(destination);
    destination.on('finish', () => {
        console.log('Файл скопирован через pipe');
        console.log('Создан: example_copy.txt\n');
        checkCopiedFile();
    });
}
function checkCopiedFile() {
    console.log('5. Проверяем скопированный файл:');
    
    const copiedContent = fs.readFileSync('example_copy.txt', 'utf8');
    console.log('Содержимое копии:', copiedContent);
    cleanup();
}
function cleanup() {
    console.log('\n6. Удаляем временные файлы:');
    if (fs.existsSync('example.txt')) {
        fs.unlinkSync('example.txt');
        console.log('Удален: example.txt');
    }
    if (fs.existsSync('example_copy.txt')) {
        fs.unlinkSync('example_copy.txt');
        console.log('Удален: example_copy.txt');
    }
}