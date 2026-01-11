const fs = require('fs').promises;
const fsSync = require('fs');
const path = require('path');

console.log('=== ЛАБОРАТОРНАЯ РАБОТА: РАБОТА С ФАЙЛАМИ ===\n');


async function createTestFile() {
    try {
        const filePath = path.join(__dirname, 'testFile.txt');
        const content = 'Это тестовый файл для лабораторной работы.\nСоздан: ' + new Date().toLocaleString();
        
        await fs.writeFile(filePath, content, 'utf8');
        console.log('✅ Файл testFile.txt создан успешно');
        return filePath;
    } catch (err) {
        console.error('❌ Ошибка создания файла:', err.message);
    }
}


async function readFileAsync(filename) {
    try {
        const data = await fs.readFile(filename, 'utf8');
        console.log('📖 Асинхронное чтение:');
        console.log(data);
        return data;
    } catch (err) {
        console.error('❌ Ошибка чтения файла:', err.message);
    }
}


function readFileSync(filename) {
    try {
        const data = fsSync.readFileSync(filename, 'utf8');
        console.log('📖 Синхронное чтение:');
        console.log(data);
        return data;
    } catch (err) {
        console.error('❌ Ошибка синхронного чтения:', err.message);
    }
}


async function appendToFile(filename, text) {
    try {
        await fs.appendFile(filename, '\n' + text + '\n');
        console.log('➕ Текст добавлен в файл:', text);
    } catch (err) {
        console.error('❌ Ошибка добавления текста:', err.message);
    }
}


async function getFileInfo(filename) {
    try {
        const stats = await fs.stat(filename);
        console.log('📊 Информация о файле:');
        console.log('  Размер:', stats.size, 'байт');
        console.log('  Создан:', stats.birthtime.toLocaleString());
        console.log('  Изменен:', stats.mtime.toLocaleString());
        console.log('  Это файл?', stats.isFile());
        console.log('  Это папка?', stats.isDirectory());
    } catch (err) {
        console.error('❌ Ошибка получения информации:', err.message);
    }
}


async function copyFile(source, destination) {
    try {
        await fs.copyFile(source, destination);
        console.log('📋 Файл скопирован в:', destination);
    } catch (err) {
        console.error('❌ Ошибка копирования:', err.message);
    }
}


async function deleteFile(filename) {
    try {
        await fs.unlink(filename);
        console.log('🗑️ Файл удален:', filename);
    } catch (err) {
        console.error('❌ Ошибка удаления:', err.message);
    }
}


async function workWithDirectories() {
    try {
        const dirPath = path.join(__dirname, 'testFolder');
        
        
        await fs.mkdir(dirPath, { recursive: true });
        console.log('📁 Папка создана:', dirPath);
        
        
        const fileInDir = path.join(dirPath, 'nestedFile.txt');
        await fs.writeFile(fileInDir, 'Файл внутри папки');
        console.log('📄 Файл создан внутри папки');
        
      
        const files = await fs.readdir(dirPath);
        console.log('📂 Содержимое папки:', files);
        
      
        await fs.rm(dirPath, { recursive: true });
        console.log('🗑️ Папка удалена');
    } catch (err) {
        console.error('❌ Ошибка работы с папками:', err.message);
    }
}


async function main() {
    console.log('1. Создание тестового файла...');
    const testFile = await createTestFile();
    
    if (!testFile) return;
    
    console.log('\n2. Чтение файла асинхронно...');
    await readFileAsync(testFile);
    
    console.log('\n3. Чтение файла синхронно...');
    readFileSync(testFile);
    
    console.log('\n4. Добавление текста в файл...');
    await appendToFile(testFile, 'Этот текст был добавлен позже.');
    
    console.log('\n5. Чтение обновленного файла...');
    await readFileAsync(testFile);
    
    console.log('\n6. Получение информации о файле...');
    await getFileInfo(testFile);
    
    console.log('\n7. Копирование файла...');
    const copiedFile = path.join(__dirname, 'testFile_copy.txt');
    await copyFile(testFile, copiedFile);
    
    console.log('\n8. Работа с папками...');
    await workWithDirectories();
    
    console.log('\n9. Удаление копии файла...');
    await deleteFile(copiedFile);
    
    console.log('\n10. Проверка существования файлов...');
    try {
        await fs.access(testFile);
        console.log('✅ Исходный файл существует');
        await fs.access(copiedFile);
        console.log('✅ Копия существует');
    } catch {
        console.log('❌ Копия файла была удалена');
    }
    
    console.log('\n=== ВЫПОЛНЕНО ===');
    console.log('Оригинальный файл:', testFile);
    console.log('Копия удалена');
}

main().catch(console.error);