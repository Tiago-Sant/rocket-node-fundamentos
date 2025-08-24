import fs from 'node:fs/promises';

const databasePath = new URL('../database.json', import.meta.url);

export class Database {
    #database = {};

    constructor() {
        fs.readFile(databasePath, 'utf-8')
            .then((data) => {
                this.#database = JSON.parse(data);
            })
            .catch(() => {
                this.#persist();
            });
    }

    #persist() {
        fs.writeFile(databasePath, JSON.stringify(this.#database)).catch(
            (error) => {
                console.error('Error persisting database:', error);
            }
        );
    }

    insert(table, data) {
        if (!this.#database[table]) {
            this.#database[table] = [data];
        } else {
            this.#database[table].push(data);
        }

        this.#persist();

        return data;
    }

    select(table, search) {
        if (search) {
            return this.#database[table].filter((row) => {
                return Object.entries(search).some(([key, value]) => {
                    return row[key].toLowerCase().includes(value.toLowerCase());
                });
            });
        }

        return this.#database[table] || [];
    }

    update(table, id, data) {
        if (!this.#database[table]) {
            return null;
        }

        const rowIndex = this.#database[table].findIndex(
            (row) => row.id === id
        );

        if (rowIndex > -1) {
            this.#database[table][rowIndex] = {
                ...this.#database[table][rowIndex],
                ...data,
            };
            this.#persist();
        }
    }

    delete(table, id) {
        if (!this.#database[table]) {
            return null;
        }

        const rowIndex = this.#database[table].findIndex(
            (row) => row.id === id
        );

        if (rowIndex > -1) {
            const deletedRow = this.#database[table].splice(rowIndex, 1)[0];

            this.#persist();
        }
    }
}
