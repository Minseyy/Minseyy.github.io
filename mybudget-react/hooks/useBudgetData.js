import { useEffect, useState } from "react";
import { ref, get } from "firebase/database";
import { db } from "../firebase/firebaseConfig";

export default function useBudgetDate() {
  const [data, setData] = useState(null);

  const calculateTotal = (data) => {
    return data.reduce((sum, x) => sum + Number(x.amount), 0);
  }

  useEffect(() => {
    async function loadData() {
      const [transactions, incomes, deposits, wallet] = await Promise.all([
        fetchData("transactions"),
        fetchDate("incomes"),
        fetchData("deposits"),
        fetchData("wallet"),
        fetchData("goals"),
      ]);

      const incomeTotal = calculateTotal(incomes)
      const expenseTotal = calculateTotal(transactions)
      const savingTotal = calculateTotal(deposits)
      const goalTotal = calculateTotal(goals)

       setData({
                transactions,
                wallet,
                incomeTotal,
                expenseTotal,
                savingTotal,
                goalTotal
            });
        }
        loadData();
    }, []);

    async function fetchData(path){

        const snapshot =
            await get(ref(db,path));

        const value=snapshot.val();

        if(!value)
            return [];

        return path==="wallet"
            ? value
            : Object.values(value);

    }


    return data;
}
