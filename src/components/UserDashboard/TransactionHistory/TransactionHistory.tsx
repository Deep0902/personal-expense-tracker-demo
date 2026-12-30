import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { Expense } from "../../../interfaces/Expense";
import "./TransactionHistory.css";
import filter from "/images/filter.svg";
import { downloadCSV } from "../../utils/csvUtils";
import csvExport from "/images/csv-export.svg";
import PopupWarning from "../../PopupWarning/PopupWarning";
import PopupConfirmation from "../../PopupConfirmation/PopupConfirmation";
// Import the dummy data
import { dummyUsers, dummyExpenses } from "../../dummyDatas";
import TransactionCard from "./TransactionCard";

const groupTransactionsByDate = (transactions: Expense[]) =>
  transactions.reduce(
    (acc, expense) => {
      (acc[expense.date] ??= []).push(expense);
      return acc;
    },
    {} as Record<string, Expense[]>
  );

// Expenses that match the search, and the date range if both dates are set
const filterExpenses = (
  userExpenses: Expense[],
  searchQuery: string,
  fromDate: string | null,
  toDate: string | null
) => {
  const from = fromDate && toDate ? new Date(fromDate) : null;
  const to = fromDate && toDate ? new Date(toDate) : null;
  return userExpenses.filter((expense) => {
    const matchesSearchQuery =
      expense.title.toLowerCase().includes(searchQuery) ||
      expense.category.toLowerCase().includes(searchQuery);
    if (!matchesSearchQuery || !from || !to) return matchesSearchQuery;

    const expenseDate = new Date(expense.date);
    return expenseDate >= from && expenseDate <= to;
  });
};

interface HistoryDetailsProps {
  userExpenses: Expense[];
  onNewTransaction: (arg: string) => void;
  onEditTransaction: (transaction: Expense) => void;
  userData: any;
  selectedCategory: string | null; // Add this prop
}

function TransactionHistory({
  userExpenses,
  onNewTransaction,
  onEditTransaction,
  selectedCategory,
  userData,
}: HistoryDetailsProps) {
  // State to manage filter overlay
  const [dateFilter, setDateFilter] = useState(false);

  // State management
  const [fromDate, setFromDate] = useState<string | null>(null);
  const [toDate, setToDate] = useState<string | null>(null);
  // Starts with the category that was clicked on the dashboard, if any
  const [searchQuery, setSearchQuery] = useState(
    selectedCategory?.toLowerCase() ?? ""
  );
  const matchingExpenses = useMemo(
    () => filterExpenses(userExpenses, searchQuery, fromDate, toDate),
    [userExpenses, searchQuery, fromDate, toDate]
  );
  // Deleting and applying dates replace the list until the filters or the data change
  const [replacement, setReplacement] = useState<{
    replaces: Expense[];
    list: Expense[];
  } | null>(null);
  const expenses =
    replacement?.replaces === matchingExpenses
      ? replacement.list
      : matchingExpenses;
  const setExpenses = (list: Expense[]) =>
    setReplacement({ replaces: matchingExpenses, list });
  const [visibleDropdownIndex, setVisibleDropdownIndex] = useState<
    number | null
  >(null);

  // Filter expenses by date
  function toggleDateFilter(applyFilter = false) {
    if (applyFilter && fromDate && toDate) {
      setExpenses(filterExpenses(userExpenses, "", fromDate, toDate));
    } else {
      setFromDate(null);
      setToDate(null);
      setExpenses(userExpenses);
    }
    setDateFilter(!dateFilter);
  }

  // Delete Expense Function
  const deleteExpense = (transaction_no: string) => {
    try {
      const transaction = expenses.find(
        (expense) => expense.transaction_no === transaction_no
      );

      if (!transaction) {
        setIsAlertSuccess(false);
        setAlertMessage("Transaction not found.");
        toggleAlertPopup();
        return;
      }

      const updatedWallet =
        transaction.transaction_type === "debit"
          ? userData.wallet + transaction.amount
          : userData.wallet - transaction.amount;

      // Remove the transaction from dummyExpenses
      const updatedExpenses = dummyExpenses.filter(
        (expense) => expense.transaction_no !== transaction_no
      );
      // Update dummyExpenses array
      dummyExpenses.splice(0, dummyExpenses.length, ...updatedExpenses);

      // Update the userData wallet
      const updatedUsers = dummyUsers.map((user) =>
        user.user_id === userData.user_id
          ? { ...user, wallet: updatedWallet }
          : user
      );
      // Update dummyUsers array
      dummyUsers.splice(0, dummyUsers.length, ...updatedUsers);

      setExpenses(updatedExpenses);
      setIsAlertSuccess(true);
      setAlertMessage("Transaction deleted and wallet updated successfully.");
      toggleAlertPopup();
    } catch (err) {
      setIsAlertSuccess(false);
      setAlertMessage(
        "Error occurred while deleting expense or updating wallet."
      );
      toggleAlertPopup();
      console.error(err);
    }
  };

  // Dropdown Logic
  const handleMouseEnter = useCallback((index: number) => {
    if (window.innerWidth > 768) {
      setVisibleDropdownIndex(index);
    }
  }, []);
  const handleMouseLeave = useCallback(() => {
    if (window.innerWidth > 768) {
      setVisibleDropdownIndex(null);
    }
  }, []);
  const handleClick = useCallback((index: number) => {
    if (window.innerWidth <= 768) {
      setVisibleDropdownIndex((visible) => (visible === index ? null : index));
    }
  }, []);

  // Search Logic
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value.toLowerCase());
  };
  // Sort transactions by date in descending order
  const sortedTransactions = useMemo(
    () =>
      expenses
        .filter(
          (expense) =>
            expense.title.toLowerCase().includes(searchQuery) ||
            expense.category.toLowerCase().includes(searchQuery) ||
            expense.amount.toString().toLocaleLowerCase().includes(searchQuery)
        )
        .sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        ),
    [expenses, searchQuery]
  );
  const groupedTransactions = useMemo(
    () => groupTransactionsByDate(sortedTransactions),
    [sortedTransactions]
  );

  // Trigger CSV download
  const handleDownloadCSV = () => {
    const data = sortedTransactions.map((transaction) => ({
      Date: new Date(transaction.date),
      Title: transaction.title,
      Category: transaction.category,
      Amount: transaction.amount,
      Type: transaction.transaction_type,
    }));

    downloadCSV(data, `${userData.user_name}'s Expenses`);
  };

  // Logic for Alert
  const [isAlertSuccess, setIsAlertSuccess] = useState(false);
  const [isPopVisible, setIsPopVisible] = useState(false);
  const toggleAlertPopup = () => {
    setIsPopVisible(!isPopVisible);
  };
  const [alertMessage, setAlertMessage] = useState("");

  // Logic for confirmation Alert
  const [showConfirmationPopup, setShowConfirmationPopup] = useState(false);
  const [confirmationTransactionNo, setConfirmationTransactionNo] = useState<
    string | null
  >(null);
  const handleConfirmShowConfirmationPopup = useCallback(
    (transaction_no: string) => {
      setConfirmationTransactionNo(transaction_no);
      setShowConfirmationPopup(true);
    },
    []
  );

  const handleConfirmation = (confirmation: boolean) => {
    if (confirmation && confirmationTransactionNo) {
      deleteExpense(confirmationTransactionNo);
    }
    setShowConfirmationPopup(false);
    setConfirmationTransactionNo(null);
  };

  useEffect(() => {
    // Scroll to the top when the component mounts and when a popup opens or closes
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [isPopVisible, showConfirmationPopup, dateFilter]);

  return (
    <>
      {isPopVisible && (
        <PopupWarning
          message={alertMessage}
          onButtonClickded={toggleAlertPopup}
          successAlert={isAlertSuccess}
        />
      )}
      {showConfirmationPopup && (
        <PopupConfirmation
          message="Are you sure you want to delete this transaction?"
          onButtonClicked={handleConfirmation}
        />
      )}
      {dateFilter && (
        <div className="overlayBackground">
          <div className="poppins-bold">
            <div className="overlayBox customFilter">
              <label className="">Custom Date Filter</label>
              <br />
              <span className="poppins-regular">From Date</span>
              <input
                type="date"
                value={fromDate || ""}
                onChange={(e) => setFromDate(e.target.value)}
              />
              <span className="poppins-regular">To Date</span>
              <input
                type="date"
                value={toDate || ""}
                onChange={(e) => setToDate(e.target.value)}
              />
              <button
                className="poppins-semibold add-button"
                onClick={() => toggleDateFilter(true)}
              >
                Apply
              </button>
              <button
                className="poppins-semibold cancel-button"
                onClick={() => toggleDateFilter(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="TransactionHistory">
        <div className="Historytitle">
          <h3>Transaction History</h3>
          <div className="mobileView">
            <button
              className="poppins-medium csvButton"
              onClick={handleDownloadCSV}
            >
              <img src={csvExport} alt="" />
              Export CSV
            </button>
          </div>

          <div className="webView searchItems">
            <input
              className="poppins-regular"
              type="text"
              placeholder="Search Transaction/Category"
              value={searchQuery}
              onChange={handleSearchChange}
            />
            <img
              src={filter}
              alt=""
              onClick={() => setDateFilter(!dateFilter)}
            />
          </div>
        </div>
        <br />
        <div className="mobileView searchItems">
          <input
            className="poppins-regular"
            type="text"
            placeholder="Search Transaction/Category"
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <img src={filter} alt="" onClick={() => setDateFilter(!dateFilter)} />
          <button
            className="poppins-medium mobileViewAddTransaction"
            onClick={() => onNewTransaction("debit")}
          >
            Add Transaction
          </button>
        </div>
        <div className="buttons-alignment">
          <button
            className="poppins-medium webView"
            onClick={() => onNewTransaction("debit")}
          >
            Add Transaction
          </button>
          <button
            className="poppins-medium csvButton webView"
            onClick={handleDownloadCSV}
          >
            <img src={csvExport} alt="" />
            Export CSV
          </button>
        </div>
        <br />
        <div className="TransactionHistory">{/* Rest of your JSX */}</div>
        <div className="historyList">
          {Object.keys(groupedTransactions).length === 0 ? (
            <div className="noExpensesMessage">
              <span className="poppins-bold">No expenses found! ☹️</span>
            </div>
          ) : (
            Object.keys(groupedTransactions).map((dates) => (
              <div key={dates}>
                <span className="date poppins-semibold">
                  {new Date(dates).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
                {groupedTransactions[dates].map((transaction, index) => (
                  <TransactionCard
                    key={index}
                    transaction={transaction}
                    index={index}
                    isMenuOpen={visibleDropdownIndex === index}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    onMenuClick={handleClick}
                    onDelete={handleConfirmShowConfirmationPopup}
                    onEdit={onEditTransaction}
                  />
                ))}
                <br />
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

const MemoizedTransactionHistory = memo(TransactionHistory);

export default MemoizedTransactionHistory;
