import GameSavingLoader from '../src/GameSavingLoader';
import read from '../src/reader';
import json from '../src/parser';

// Мокируем модули
jest.mock('../src/reader');
jest.mock('../src/parser');

describe('GameSavingLoader (async/await)', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('should load game saving successfully', async () => {
        read.mockResolvedValue('mocked arraybuffer');
        json.mockResolvedValue('{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}');

        const saving = await GameSavingLoader.load();
        expect(saving).toEqual({
            id: 9,
            created: 1546300800,
            userInfo: {
                id: 1,
                name: 'Hitman',
                level: 10,
                points: 2000,
            },
        });
    });

    test('should handle error if read fails', async () => {
        read.mockRejectedValue(new Error('Read error'));
        await expect(GameSavingLoader.load()).rejects.toThrow('Failed to load game saving: Read error');
    });

    test('should handle error if json fails', async () => {
        read.mockResolvedValue('mocked arraybuffer');
        json.mockRejectedValue(new Error('JSON parsing error'));
        await expect(GameSavingLoader.load()).rejects.toThrow('Failed to load game saving: JSON parsing error');
    });
});