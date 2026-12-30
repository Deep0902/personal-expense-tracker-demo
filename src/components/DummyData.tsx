import { useNavigate } from "react-router-dom";
import { dummyAdmins, dummyUsers, dummyExpenses } from "./dummyDatas"; // Import the dummy data

export default function DummyData() {
  const navigate = useNavigate();

  return (
    <>
      <div className="">
        <h4>Expenses Collection</h4>
        <table>
          <thead>
            <tr>
              <th>User ID</th>
              <th>Title</th>
              <th>Category</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Transaction Type</th>
              <th>Transaction No</th>
            </tr>
          </thead>
          <tbody>
            {dummyExpenses.map((expense, index) => (
              <tr key={index}>
                <td>{expense.user_id}</td>
                <td>{expense.title}</td>
                <td>{expense.category}</td>
                <td>{expense.date}</td>
                <td>{expense.amount}</td>
                <td>{expense.transaction_type}</td>
                <td>{expense.transaction_no}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <br />
        <h4>Admin Collection</h4>
        <table>
          <thead>
            <tr>
              <th>Admin ID</th>
              <th>Admin Password</th>
            </tr>
          </thead>
          <tbody>
            {dummyAdmins.map((admin, index) => (
              <tr key={index}>
                <td>{admin.admin_id}</td>
                <td>{admin.admin_pass}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <br />
        <h4>Users Collection</h4>
        <table>
          <thead>
            <tr>
              <th>User ID</th>
              <th>User Name</th>
              <th>User Email</th>
              <th>User Password</th>
            </tr>
          </thead>
          <tbody>
            {dummyUsers.map((user, index) => (
              <tr key={index}>
                <td>{user.user_id}</td>
                <td>{user.user_name}</td>
                <td>{user.user_email}</td>
                <td>{user.user_pass}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        onClick={() => {
          navigate("/personal-expense-tracker-demo");
        }}
      >
        Home
      </button>
    </>
  );
}
