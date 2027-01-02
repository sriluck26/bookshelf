export const categories = [
"Adventure",
"Fantasy",
"Fiction",
"Biography",
"History",
"Mystery",
"Science fiction",
];


export interface Book {
id: number;
title: string;
author: string;
category: string;
year: number;
description: string;
}

export type BookDraft = Omit<Book, 'id'>

export interface Loan {
  bookId: number;
  username: string;
}