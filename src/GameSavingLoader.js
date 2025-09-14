import read from './reader';
import json from './parser';

export default class GameSavingLoader {
    static async load() {
        try {
            // Ждем, пока прочитаются данные
            const data = await read();
            // Ждем, пока данные преобразуются в строку
            const jsonString = await json(data);
            // Парсим строку в объект
            const savingObject = JSON.parse(jsonString);
            return savingObject;
        } catch (error) {
            // Ловим и пробрасываем ошибку дальше с понятным сообщением
            throw new Error(`Failed to load game saving: ${error.message}`);
        }
    }
}