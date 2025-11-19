import { livre } from '../models/livre';

export class ApiService {
    static fetchBooks(): Promise<livre[]> {
        const books: livre[] = [
            { id: 1, title: "Le Petit Prince", author: "Antoine de Saint-Exupéry", year: 1943, available: true },
            { id: 2, title: "1984", author: "George Orwell", year: 1949, available: false },
            { id: 3, title: "Harry Potter à l'école des sorciers", author: "J.K. Rowling", year: 1997, available: true },
        ];

        return new Promise(resolve => {
            setTimeout(() => resolve(books), 1000); 
        });
    }
}
