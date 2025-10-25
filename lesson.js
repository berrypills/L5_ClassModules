export class Lesson {
    #title;
    #duration;
    #isCompleted;
    #materials;

    constructor(title = "", duration = 0, materials = []) {
        this.#title = title;
        this.#duration = duration;
        this.#materials = materials;
        this.#isCompleted = false;
    }

    get title() {
        return this.#title;
    }

    get duration() {
        return this.#duration;
    }

    get isCompleted() {
        return this.#isCompleted;
    }

    get materials() {
        return [...this.#materials];
    }

    set title(value) {
        if (typeof value === 'string' && value.length > 0) {
            this.#title = value;
        } else {
            console.error("Название урока должно быть непустой строкой");
        }
    }

    set duration(value) {
        if (typeof value === 'number' && value > 0 && value <= 180) {
            this.#duration = value;
        } else {
            console.error("Длительность урока должна быть числом от 1 до 180 минут");
        }
    }

    set isCompleted(value) {
        if (typeof value === 'boolean') {
            this.#isCompleted = value;
        } else {
            console.error("isCompleted должен быть булевым значением");
        }
    }

    set materials(value) {
        if (Array.isArray(value)) {
            this.#materials = [...value];
        } else {
            console.error("Materials должен быть массивом");
        }
    }

    show() {
        console.log("=== Информация об уроке ===");
        console.log(`Название: ${this.#title}`);
        console.log(`Длительность: ${this.#duration} минут`);
        console.log(`Завершен: ${this.#isCompleted ? 'Да' : 'Нет'}`);
        console.log(`Материалы: ${this.#materials.join(', ') || 'нет'}`);
        console.log("===========================");
    }

    delete() {
        this.#title = null;
        this.#duration = null;
        this.#materials = null;
        this.#isCompleted = null;
        
        Object.keys(this).forEach(key => {
            delete this[key];
        });
        
        console.log("Урок удален");
    }

    copy() {
        return this;
    }

    #autoCompleteIfReady() {
        if (this.#materials.length >= 3 && !this.#isCompleted) {
            this.#isCompleted = true;
            console.log("Урок автоматически завершен (достаточно материалов)");
            return true;
        }
        return false;
    }

    checkAutoCompletion() {
        return this.#autoCompleteIfReady();
    }

    addMaterial(material) {
        if (typeof material === 'string' && material.length > 0) {
            this.#materials.push(material);
            this.#autoCompleteIfReady();
            return true;
        }
        return false;
    }

    static clone(lesson) {
        return new Lesson(lesson.title, lesson.duration, lesson.materials);
    }
}