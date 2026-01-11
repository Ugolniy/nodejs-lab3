
const EventEmitter = require('events');

class AlarmClock extends EventEmitter {
    constructor(name) {
        super();
        this.name = name;
        this.isOn = false;
    }
    
    setAlarm(time) {
        console.log(`"${this.name}" установлен на ${time}`);
        this.isOn = true;
        this.emit('alarmSet', time);
    }
    
    ring() {
        if (this.isOn) {
            console.log('ААААА БУДИЛЬНИК ЗВЕНИТ!');
            this.emit('ringing');
        }
    }
    turnOff() {
        console.log('Будильник выключен');
        this.isOn = false;
        this.emit('turnedOff');
    }
}

console.log('\n1. Создаем будильник');
const myAlarm = new AlarmClock('Мой будильник');


myAlarm.on('alarmSet', (time) => {
    console.log(`Нужно проснуться в ${time}`);
});

myAlarm.on('ringing', () => {
    console.log('Надо вставать, нооо....');
});

myAlarm.on('turnedOff', () => {
    console.log('Спать дальше!');
    console.log('zzzzzzzzzzzz...');
});

myAlarm.on('error', (error) => {
    console.log('Ошибка:', error);
});

console.log('\n2. Устанавливаем будильник на 7:00');
myAlarm.setAlarm('7:00');

console.log('\n3. Проходит ночь');
setTimeout(() => {
    console.log('\n4. Наступает утро 7:00');
    myAlarm.ring();
    
    setTimeout(() => {
        console.log('\n5. Выключаем будильник');
        myAlarm.turnOff();
    }, 1000);
}, 2000);