import { useQuery } from "@tanstack/react-query";
import LoadingSpinner from "../../../components/Shared/LoadingSpinner";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const SurveyFeedbacks = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { data: surveys = [], isLoading } = useQuery({
    queryKey: ["my-listings", user?.email],
    enabled: Boolean(user?.email),
    queryFn: async () => {
      const { data } = await axiosSecure.get(`/my-listings/${user.email}`);
      return data;
    },
  });
  const feedbacks = surveys.filter(
    (survey) => survey.status === "unpublish" && survey.feedback
  );

  if (isLoading) return <LoadingSpinner />;

  return (
    <section>
      <header className="dashboard-page-heading">
        <p className="eyebrow">Surveyor workspace</p>
        <h1>Admin feedback</h1>
        <p>Review feedback left when a survey was unpublished.</p>
      </header>
      {feedbacks.length ? (
        <div className="dashboard-list">
          {feedbacks.map((survey) => (
            <article className="dashboard-card feedback-card" key={survey._id}>
              <span className="topic-pill">{survey.category}</span>
              <h2>{survey.title}</h2>
              <p>{survey.feedback}</p>
              {survey.unpublishedAt && (
                <time dateTime={new Date(survey.unpublishedAt).toISOString()}>
                  {new Date(survey.unpublishedAt).toLocaleDateString()}
                </time>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">There is no admin feedback for your surveys.</div>
      )}
    </section>
  );
};

export default SurveyFeedbacks;
