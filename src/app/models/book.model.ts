export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  genre: string;
  publishedDate: Date;
  available: boolean;
  description?: string;
  totalCopies: number;
  availableCopies: number;
}

export interface Member {
  id: number;
  name: string;
  email: string;
  phone: string;
  membershipDate: Date;
  isActive: boolean;
}

export interface Transaction {
  id: number;
  bookId: number;
  memberId: number;
  borrowDate: Date;
  dueDate: Date;
  returnDate?: Date;
  status: 'borrowed' | 'returned' | 'overdue';
}
