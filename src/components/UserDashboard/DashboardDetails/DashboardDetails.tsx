import { Expense } from "../../../interfaces/Expense";
import "./DashboardDetails.css";
import addTransaction from "/images/add-transaction.svg";
import debitTransactionImg from "/images/debit-transaction.svg";
import expand from "/images/expand.svg";
import { lazy, memo, Suspense, useEffect, useMemo, useState } from "react";
import editProfileImg from "/images/avatars/edit-profile-img.svg";
import { toSentenceCase } from "../../utils/textUtils";
import { loadExpenseChart } from "./loadExpenseChart";

const ExpenseChart = lazy(loadExpenseChart);

// Emojis for category
const categoryEmojis: { [key: string]: string } = {
  Entertainment: "🍿",
  Fuel: "⛽",
  Groceries: "🛒",
  Subscriptions: "💳",
  Fruits: "🍍",
  Vegetables: "🥕",
  Medicines: "💊",
  Medicals: "💊",
  Rent: "🏠",
  Utilities: "💡",
  Transportation: "🚌",
  Dining: "🍽️",
  Shopping: "🛍️",
  Education: "📚",
  Travel: "✈️",
  Health: "🏥",
  Savings: "💰",
  Insurance: "📄",
  Gifts: "🎁",
  Charity: "❤️",
  Pets: "🐾",
  "Personal Care": "💅",
  Clothing: "👔",
  Electronics: "📱",
  "Home Maintenance": "🔧",
  Fitness: "🏋️",
  Snacks: "🍫",
  Coffee: "☕",
  Hobbies: "🎨",
  Investments: "📈",
  Loans: "💸",
  Taxes: "🧾",
  Internet: "🌐",
  Cleaning: "🧹",
  "Work Expenses": "💼",
  Childcare: "🍼",
  "Vehicle Maintenance": "🚗",
  Gardening: "🌱",
  Cosmetics: "💄",
  Furniture: "🛋️",
  Life: "🥳",
  Bills: "🗒️",
};

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const formatMonthYear = (month: number, year: number) =>
  `${monthNames[month]} ${year}`;

const formatMonthInputValue = (month: number, year: number) => {
  const formattedMonth = (month + 1).toString().padStart(2, "0"); // Add 1 because months are 0-indexed
  return `${year}-${formattedMonth}`;
};

const capitalizeFirstLetterOfEachWord = (str: string) => {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

// Adds up the debits of one month, in total and per category
const calculateMonthlyTotals = (
  expenses: Expense[],
  selectedMonth: number,
  selectedYear: number
) => {
  const categoryTotals: Record<string, number> = {};
  let totalMonthlyExpenses = 0;

  expenses.forEach((expense) => {
    const expenseDate = new Date(expense.date);
    if (
      expense.transaction_type === "debit" &&
      expenseDate.getMonth() === selectedMonth &&
      expenseDate.getFullYear() === selectedYear
    ) {
      const category = expense.category.toLowerCase(); // Normalize category to lowercase
      categoryTotals[category] =
        (categoryTotals[category] || 0) + expense.amount;
      totalMonthlyExpenses += expense.amount;
    }
  });

  return { categoryTotals, totalMonthlyExpenses };
};

interface DashboardDetailsProps {
  userExpenses: Expense[];
  wallet: number;
  username: any;
  onHistoryClick: (tab: string, category: string) => void; // Updated
  onNewTransaction: (arg: string) => void;
}

function DashboardDetails({
  userExpenses,
  wallet,
  username,
  onHistoryClick,
  onNewTransaction,
}: DashboardDetailsProps) {
  const [selectedMonth, setSelectedMonth] = useState<number>(
    new Date().getMonth()
  );
  const [selectedYear, setSelectedYear] = useState<number>(
    new Date().getFullYear()
  );

  // Only recalculated when the expenses or the chosen month change
  const { categoryTotals, totalMonthlyExpenses } = useMemo(
    () => calculateMonthlyTotals(userExpenses, selectedMonth, selectedYear),
    [userExpenses, selectedMonth, selectedYear]
  );

  //Handle Expand click
  const handleHistoryClick = (category: string) => {
    onHistoryClick("History", category);
  };

  const handleMonthYearChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const [year, month] = event.target.value.split("-").map(Number);
    setSelectedMonth(month - 1); // JavaScript months are 0-indexed
    setSelectedYear(year);
  };

  const [chooseMonthExpenses, setChooseMonthExpenses] = useState(false);
  const resetToCurrentMonthYear = () => {
    setSelectedMonth(new Date().getMonth());
    setSelectedYear(new Date().getFullYear());
    setChooseMonthExpenses(!chooseMonthExpenses);
  };
  useEffect(() => {
    // Scroll to the top when the component mounts and when the month picker opens or closes
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [chooseMonthExpenses]);
  return (
    <>
      {chooseMonthExpenses && (
        <div className="overlayBackground ">
          <div className="poppins-bold">
            <div className="overlayBox monthYear">
              <label className="">Choose Month and year</label>
              <br />
              <span className="poppins-regular">
                Select to view expenses of
              </span>
              <input
                type="month"
                onChange={handleMonthYearChange}
                value={formatMonthInputValue(selectedMonth, selectedYear)}
              />
              <button
                className="poppins-semibold add-button"
                onClick={() => setChooseMonthExpenses(!chooseMonthExpenses)}
              >
                Apply
              </button>
              <button
                className="poppins-semibold cancel-button"
                onClick={resetToCurrentMonthYear}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="dashboardDetails">
        <div className="displayUsername">
          <span className="poppins-bold">Hello, {username}!</span>
        </div>
        <div className="monthExpenses">
          <span className="poppins-semibold">
            Expenses for {formatMonthYear(selectedMonth, selectedYear)}
            :&nbsp;&nbsp;
          </span>
          <span className="inter-bold">
            ₹ {totalMonthlyExpenses.toLocaleString()}
          </span>
          <img
            className="editIcon"
            onClick={() => setChooseMonthExpenses(!chooseMonthExpenses)}
            src={editProfileImg}
            alt=""
          />
        </div>
        <br />
        <div className="overview">
          <div className="transactionActions">
            <div onClick={() => onNewTransaction("credit")}>
              <img src={addTransaction} alt="" />
              <span className="poppins-regular">Add Credit Transaction</span>
            </div>
            <div
              className="customLeftBorder"
              onClick={() => onNewTransaction("debit")}
            >
              <img src={debitTransactionImg} alt="" />
              <span className="poppins-regular debitTransactiontext">
                Add Debit Transaction
              </span>
            </div>
          </div>
          <div className="wallet">
            <p className="poppins-bold">My Wallet 🪙</p>
            <span className="inter-extra-bold">
              ₹ {wallet.toLocaleString()}
            </span>
          </div>
        </div>
        <br />
        <div className="breakdown">
          <span className="poppins-semibold">Category wise breakdown</span>
          <br />
          <label className="poppins-light">
            Where exactly is your money going?
          </label>
          <br />
          <br />
          <div className="categoryCards">
            {Object.keys(categoryTotals).map((category) => (
              <div
                key={category}
                className="cards"
                onClick={() => handleHistoryClick(category)}
              >
                <div>
                  <span className="poppins-semibold">
                    {categoryEmojis[
                      capitalizeFirstLetterOfEachWord(category)
                    ] || "📝"}{" "}
                    {toSentenceCase(category)}
                  </span>
                  <img className="expandIcon" src={expand} alt="expand" />
                </div>
                <label className="inter-extra-bold">
                  ₹ {categoryTotals[category].toLocaleString()}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
      <br />
      <div className="dashboardDetails">
        <div className="breakdown">
          <span className="poppins-semibold">Visualize your breakdown</span>
          <br />
        </div>
        {/* Add the Pie Chart here */}
        <br />
        {Object.keys(categoryTotals).length > 0 ? (
          <Suspense fallback={null}>
            <div className="pieChartContainer webView2">
              <span className="poppins-semibold">
                Click on categories to show/hide them
              </span>
              <ExpenseChart categoryTotals={categoryTotals} view="web" />
            </div>
            <div className="pieChartContainer mobileView2">
              <span className="poppins-semibold">
                Click on categories to show/hide them
              </span>
              <br />
              <br />
              <ExpenseChart categoryTotals={categoryTotals} view="mobile" />
            </div>
          </Suspense>
        ) : (
          <div className="pieChartContainerEmpty">
            <p className="poppins-semibold ">
              There is nothing to display here! 😲
            </p>
          </div>
        )}
      </div>
      <br />
    </>
  );
}

const MemoizedDashboardDetails = memo(DashboardDetails);

export default MemoizedDashboardDetails;
