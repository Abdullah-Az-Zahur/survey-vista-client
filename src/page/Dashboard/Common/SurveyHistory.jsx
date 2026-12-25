import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import LoadingSpinner from "../../../components/Shared/LoadingSpinner";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const SurveyHistory = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { data: responses = [], isLoading, isError } = useQuery({
    queryKey: ["survey-result", user?.email],
    enabled: Boolean(user?.email),
    queryFn: async () => {
      const { data } = await axiosSecure.get(`/survey-result/${user.email}`);
      return data;
    },
  });

  if (isLoading) return <LoadingSpinner />;

  return (
    <section>
      <Helmet><title>My responses | Survey Vista</title></Helmet>
      <header className="dashboard-page-heading">
        <p className="eyebrow">Your account</p>
        <h1>My responses</h1>
        <p>Surveys you have taken part in.</p>
      </header>
      {isError ? (
        <div className="empty-state" role="alert">Unable to load your responses.</div>
      ) : responses.length ? (
        <div className="table-scroll dashboard-card">
          <table className="data-table">
            <thead>
              <tr><th>Survey</th><th>Category</th><th>Your vote</th><th>Comment</th><th>Submitted</th></tr>
            </thead>
            <tbody>
              {responses.map((response) => (
                <tr key={response._id}>
                  <td><strong>{response.title}</strong></td>
                  <td>{response.category || "—"}</td>
                  <td>
                    {response.answers?.length > 1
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
        <div className="empty-state">Your survey responses will appear here.</div>
      )}
    </section>
  );
};

export default SurveyHistory;
