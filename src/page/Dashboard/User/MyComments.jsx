import { useQuery } from "@tanstack/react-query";
import LoadingSpinner from "../../../components/Shared/LoadingSpinner";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const MyComments = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { data: responses = [], isLoading } = useQuery({
    queryKey: ["survey-result", user?.email],
    enabled: Boolean(user?.email),
    queryFn: async () => {
      const { data } = await axiosSecure.get(`/survey-result/${user.email}`);
      return data;
    },
  });
  const comments = responses.filter((response) => response.comment?.trim());

  if (isLoading) return <LoadingSpinner />;

  return (
    <section>
      <header className="dashboard-page-heading">
        <p className="eyebrow">Pro membership</p>
        <h1>My comments</h1>
        <p>Your comments attached to survey responses.</p>
      </header>
      {comments.length ? (
        <div className="dashboard-list">
          {comments.map((response) => (
            <article className="dashboard-card comment-card" key={response._id}>
              <span className="topic-pill">{response.category || "Survey"}</span>
              <h2>{response.title || "Survey response"}</h2>
              <p>“{response.comment}”</p>
              <span className="comment-vote">Your vote: {response.selectedValue}</span>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">Your survey comments will appear here.</div>
      )}
    </section>
  );
};

export default MyComments;
