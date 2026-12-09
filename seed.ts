import dotenv from 'dotenv'
import { drizzle } from 'drizzle-orm/neon-http'
import { categoriesTable, transactionsTable } from './db/schema';

dotenv.config({
     path: '.env.local' 
});

const db = drizzle(process.env.DATABASE_URL!);


   const categoriesSeeData: (typeof categoriesTable.$inferInsert)[] = [
    {
        name: "Salary",
        type: "income"
    },
    {
        name: "Freelance",
        type: "income"
    },
    {
        name: "Investments",
        type: "income"
    },
    {
        name: "Groceries",
        type: "expense"
    },
    {
        name: "Rent",
        type: "expense"
    },
    {
        name: "Utilities",
        type: "expense"
    },
    {
        name: "Entertainment",
        type: "expense"
    }
   ];

   async function main(){
    await db.insert(categoriesTable).values(categoriesSeeData)
   }

   main();