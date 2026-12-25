import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import LoadingSpinner from "../../../components/Shared/LoadingSpinner";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const AllSurveyHistory = () => {
  const axiosSecure = useAxiosSecure();
  const { data: responses = [], isLoading, isError } = useQuery({
    queryKey: ["admin-survey-responses"],
    queryFn: async () => {
      const { data } = await axiosSecure.get("/all-survey-result");
      return data;
    },
  });

  if (isLoading) return <LoadingSpinner />;

  return (
    <section>
      <Helmet><title>Survey responses | Survey Vista</title></Helmet>
      <header className="dashboard-page-heading">
        <p className="eyebrow">Admin workspace</p>
        <h1>All survey responses</h1>
        <p>{responses.length} community responses</p>
      </header>
      {isError ? (
        <div className="empty-state" role="alert">Unable to load survey responses.</div>
      ) : responses.length ? (
        <div className="table-scroll dashboard-card">
          <table className="data-table">
            <thead>
              <tr><th>Survey</th><th>Category</th><th>Email</th><th>Answers</th><th>Comment</th><th>Date</th></tr>
            </thead>
            <tbody>
              {responses.map((response) => (
                <tr key={response._id}>
                  <td><strong>{response.title}</strong></td>
                  <td>{response.category || "—"}</td>
                  <td>{response.userEmail}</td>
                  <td>
                    {response.answers?.length
                      ? response.answers.map((answer) => `${answer.question}: ${answer.selectedValue}`).join("; ")
                      : response.selectedValue}
                  </td>
                  <td>{response.comment || "—"}</td>
                  <td>{new Date(response.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">No survey responses are available yet.</div>
      )}
    </section>
  );
};

export default AllSurveyHistory;
