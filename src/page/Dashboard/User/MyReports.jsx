import { useQuery } from "@tanstack/react-query";
import LoadingSpinner from "../../../components/Shared/LoadingSpinner";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const MyReports = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { data: reports = [], isLoading } = useQuery({
    queryKey: ["my-reports", user?.email],
    enabled: Boolean(user?.email),
    queryFn: async () => {
      const { data } = await axiosSecure.get(`/reports/${user.email}`);
      return data;
    },
  });

  if (isLoading) return <LoadingSpinner />;

  return (
    <section>
      <header className="dashboard-page-heading">
        <p className="eyebrow">Your account</p>
        <h1>My reports</h1>
        <p>Review the surveys you have flagged for the admin team.</p>
      </header>
      {reports.length ? (
        <div className="dashboard-list">
          {reports.map((report) => (
            <article className="dashboard-card report-card" key={report._id}>
              <div>
                <span className="topic-pill">{report.status || "pending"}</span>
                <h2>{report.surveyTitle || "Survey"}</h2>
                <p>{report.reason}</p>
              </div>
              <time dateTime={new Date(report.createdAt).toISOString()}>
                {new Date(report.createdAt).toLocaleDateString()}
              </time>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">You have not reported any surveys.</div>
      )}
    </section>
  );
};

export default MyReports;
