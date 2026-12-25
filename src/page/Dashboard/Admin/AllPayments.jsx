import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import LoadingSpinner from "../../../components/Shared/LoadingSpinner";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const AllPayments = () => {
  const axiosSecure = useAxiosSecure();
  const { data: payments = [], isLoading, isError } = useQuery({
    queryKey: ["payments"],
    queryFn: async () => {
      const { data } = await axiosSecure.get("/payments");
      return data;
    },
  });

  if (isLoading) return <LoadingSpinner />;

  return (
    <section>
      <Helmet><title>Payments | Survey Vista</title></Helmet>
      <header className="dashboard-page-heading">
        <p className="eyebrow">Admin workspace</p>
        <h1>Payments</h1>
        <p>{payments.length} confirmed transactions</p>
      </header>
      {isError ? (
        <div className="empty-state" role="alert">Unable to load payment records.</div>
      ) : payments.length ? (
        <div className="table-scroll dashboard-card">
          <table className="data-table">
            <thead>
              <tr><th>Email</th><th>Transaction</th><th>Amount</th><th>Date</th></tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment._id}>
                  <td>{payment.email}</td>
                  <td><code>{payment.transactionId}</code></td>
                  <td>{new Intl.NumberFormat(undefined, {
                    style: "currency",
                    currency: payment.currency?.toUpperCase() || "USD",
                  }).format(payment.price)}</td>
                  <td>{new Date(payment.date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">No payment records yet.</div>
      )}
    </section>
  );
};

export default AllPayments;
