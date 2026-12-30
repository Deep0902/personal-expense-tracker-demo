import { memo } from "react";
import { Expense } from "../../../interfaces/Expense";
import moreIcon from "/images/more-dots.svg";
import { toSentenceCase } from "../../utils/textUtils";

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
  "Personal care": "💅",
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
};

interface TransactionCardProps {
  transaction: Expense;
  index: number;
  isMenuOpen: boolean;
  onMouseEnter: (index: number) => void;
  onMouseLeave: () => void;
  onMenuClick: (index: number) => void;
  onDelete: (transaction_no: string) => void;
  onEdit: (transaction: Expense) => void;
}

function TransactionCard({
  transaction,
  index,
  isMenuOpen,
  onMouseEnter,
  onMouseLeave,
  onMenuClick,
  onDelete,
  onEdit,
}: TransactionCardProps) {
  return (
    <div className="transactionCard">
      <div
        className={
          transaction.transaction_type === "debit"
            ? "red-emoji categoryEmoji"
            : "green-emoji categoryEmoji"
        }
      >
        {categoryEmojis[transaction.category] || "📝"}
      </div>
      <div className="categoryInfo">
        <span className="poppins-bold">
          {toSentenceCase(transaction.title)} (
          {toSentenceCase(transaction.category)})
        </span>
        <br />
        <label
          className={
            transaction.transaction_type === "debit"
              ? "moneyDebit inter-semibold"
              : " moneyCredit inter-semibold"
          }
        >
          ₹ {transaction.amount.toLocaleString()}
        </label>
      </div>
      <div
        className="moreIconContainer"
        onMouseEnter={() => onMouseEnter(index)}
        onMouseLeave={onMouseLeave}
        onClick={() => onMenuClick(index)}
      >
        <img className="moreIcon" src={moreIcon} alt="more options" />
        {isMenuOpen && (
          <div className="historyDropdown">
            <p onClick={() => onDelete(transaction.transaction_no)}>Delete</p>

            <p onClick={() => onEdit(transaction)}>Edit</p>
          </div>
        )}
      </div>

      <br />
      <br />
    </div>
  );
}

// Memoized: opening one menu no longer renders every other transaction
const MemoizedTransactionCard = memo(TransactionCard);

export default MemoizedTransactionCard;
