import { Lesson } from '.lesson.js';

export class MathLesson extends Lesson {
    #difficultyLevel;
    #hasHomework;
    #topics;

    constructor(title = , duration = 0, materials = [], difficultyLevel = medium, topics = []) {
        super(title, duration, materials);
        this.#difficultyLevel = difficultyLevel;
        this.#hasHomework = true;
        this.#topics = topics;
    }

    get difficultyLevel() {
        return this.#difficultyLevel;
    }

    get hasHomework() {
        return this.#hasHomework;
    }

    get topics() {
        return [...this.#topics];
    }

    set difficultyLevel(value) {
        const validLevels = [easy, medium, hard, expert];
        if (validLevels.includes(value)) {
            this.#difficultyLevel = value;
        } else {
            console.error(Уровень сложности должен быть easy, medium, hard или expert);
        }
    }

    set hasHomework(value) {
        if (typeof value === 'boolean') {
            this.#hasHomework = value;
        } else {
            console.error(hasHomework должен быть булевым значением);
        }
    }

    set topics(value) {
        if (Array.isArray(value)) {
            this.#topics = [...value];
        } else {
            console.error(Topics должен быть массивом);
        }
    }

    show() {
        console.log(=== Информация о математическом уроке ===);
        console.log(`Название ${this.title}`);
        console.log(`Длительность ${this.duration} минут`);
        console.log(`Уровень сложности ${this.#difficultyLevel}`);
        console.log(`Есть домашнее задание ${this.#hasHomework  'Да'  'Нет'}`);
        console.log(`Темы ${this.#topics.join(', ')  'нет'}`);
        console.log(`Материалы ${this.materials.join(', ')  'нет'}`);
        console.log(`Завершен ${this.isCompleted  'Да'  'Нет'}`);
        console.log(========================================);
    }

    delete() {
        this.#difficultyLevel = null;
        this.#hasHomework = null;
        this.#topics = null;
        
        super.delete();
        console.log(Математический урок полностью удален);
    }

    copy() {
        return this;
    }

    addTopic(topic) {
        if (typeof topic === 'string' && topic.length  0) {
            this.#topics.push(topic);
            return true;
        }
        return false;
    }

    static clone(mathLesson) {
        return new MathLesson(
            mathLesson.title,
            mathLesson.duration,
            mathLesson.materials,
            mathLesson.difficultyLevel,
            mathLesson.topics
        );
    }
}