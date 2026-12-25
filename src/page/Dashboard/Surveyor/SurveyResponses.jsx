import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import LoadingSpinner from "../../../components/Shared/LoadingSpinner";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const SurveyResponses = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const [view, setView] = useState("chart");
  const { data: responses = [], isLoading } = useQuery({
    queryKey: ["survey-responses", id],
    queryFn: async () => {
      const { data } = await axiosSecure.get(`/survey-responses/${id}`);
      return data;
    },
  });

  if (isLoading) return <LoadingSpinner />;

  const voteCounts = responses.reduce(
    (counts, response) => {
      const answers = response.answers?.length
        ? response.answers
        : [{ selectedValue: response.selectedValue }];
      for (const answer of answers) {
        if (answer.selectedValue === "Yes") counts.yes += 1;
        if (answer.selectedValue === "No") counts.no += 1;
      }
      return counts;
    },
    { yes: 0, no: 0 }
  );
  const total = voteCounts.yes + voteCounts.no;

  return (
    <section>
      <Link to="/dashboard/my-listings" className="back-link">← My surveys</Link>
      <header className="dashboard-page-heading">
        <p className="eyebrow">Surveyor workspace</p>
        <h1>Survey responses</h1>
        <p>{responses.length} participant responses</p>
      </header>
      <div className="responses-toolbar">
        <div>
          <h2>Response results</h2>
          <p>Switch between a quick chart and individual responses.</p>
        </div>
        <div className="view-toggle" role="group" aria-label="Response view">
          <button
            type="button"
            className={view === "chart" ? "active" : ""}
            aria-pressed={view === "chart"}
            onClick={() => setView("chart")}
          >
            Chart
          </button>
          <button
            type="button"
            className={view === "table" ? "active" : ""}
            aria-pressed={view === "table"}
            onClick={() => setView("table")}
          >
            Table
          </button>
        </div>
      </div>
      {view === "chart" ? (
        <div className="dashboard-card">
          <h2 className="view-heading">Yes / No breakdown</h2>
          <div className="response-chart" role="img" aria-label={`Yes ${voteCounts.yes}, No ${voteCounts.no}`}>
            <div className="response-chart__bar">
              <span className="response-chart__yes" style={{ height: `${total ? (voteCounts.yes / total) * 100 : 0}%` }} />
              <span className="response-chart__no" style={{ height: `${total ? (voteCounts.no / total) * 100 : 0}%` }} />
            </div>
            <div className="response-chart__legend">
              <span><i className="legend-yes" /> Yes <strong>{voteCounts.yes}</strong></span>
              <span><i className="legend-no" /> No <strong>{voteCounts.no}</strong></span>
            </div>
          </div>
        </div>
      ) : (
        <div className="dashboard-card response-table-card">
          <h2 className="view-heading">Individual responses</h2>
          {responses.length ? (
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr><th>No.</th><th>User email</th><th>User name</th><th>Vote / answers</th><th>Comment</th></tr>
                </thead>
                <tbody>
                  {responses.map((response, index) => (
                    <tr key={response._id}>
                      <td>{index + 1}</td>
                      <td>{response.userEmail}</td>
                      <td>{response.userName || "—"}</td>
                      <td>
                        {response.answers?.length > 1 ? (
                          <ul className="answer-list">
                            {response.answers.map((answer) => (
                              <li key={answer.questionId}>
                                {answer.question}: <strong>{answer.selectedValue}</strong>
                              </li>
                            ))}
                          </ul>
                        ) : response.selectedValue}
                      </td>
                      <td>{response.comment || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">No responses have been received yet.</div>
          )}
        </div>
      )}
    </section>
  );
};

export default SurveyResponses;
