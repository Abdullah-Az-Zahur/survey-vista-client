import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import LoadingSpinner from "../../../components/Shared/LoadingSpinner";
import useAuth from "../../../hooks/useAuth";
import useAxiosPublic from "../../../hooks/useAxiosPublic";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const SurveyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const axiosPublic = useAxiosPublic();
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const [answersByQuestion, setAnswersByQuestion] = useState({});
  const [comment, setComment] = useState("");

  const {
    data: survey,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["survey", id],
    queryFn: async () => {
      const { data } = await axiosPublic.get(`/survey/${id}`);
      return data;
    },
  });

  const { data: responses = [] } = useQuery({
    queryKey: ["survey-result", user?.email],
    enabled: Boolean(user?.email),
    queryFn: async () => {
      const { data } = await axiosSecure.get(`/survey-result/${user.email}`);
      return data;
    },
  });

  const myResponse = responses.find((response) => response.surveyId === id);
  const deadline = survey?.deadline ? new Date(survey.deadline) : null;
  const isClosed = deadline ? deadline.getTime() <= Date.now() : false;
  const alreadyVoted = Boolean(myResponse);
  const yes = Number(survey?.yes) || 0;
  const no = Number(survey?.no) || 0;
  const total = yes + no;
  const canSeeResults = alreadyVoted || isClosed;
  const isPro = user?.pro === "yes" || user?.role === "pro-user";
  const questions = survey?.questions?.length
    ? survey.questions.map((question, index) => ({
        ...question,
        id: String(question.id || index + 1),
        title: question.title || question.text || survey.title,
      }))
    : [{ id: "1", title: survey?.title || "Your response" }];

  const voteMutation = useMutation({
    mutationFn: async (response) => {
      const { data } = await axiosSecure.put("/survey-result", response);
      return data;
    },
    onSuccess: async () => {
      toast.success("Your response has been recorded.");
      setComment("");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["survey", id] }),
        queryClient.invalidateQueries({ queryKey: ["survey-result", user?.email] }),
        queryClient.invalidateQueries({ queryKey: ["my-listings", user?.email] }),
      ]);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Unable to submit your response.");
    },
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!user) {
      navigate("/login", { state: { from: `/survey/${id}` } });
      return;
    }
    if (questions.some((question) => !answersByQuestion[question.id])) {
      toast.error("Answer every question before submitting.");
      return;
    }
    voteMutation.mutate({
      surveyId: id,
      answers: questions.map((question) => ({
        questionId: question.id,
        selectedValue: answersByQuestion[question.id],
      })),
      comment: isPro ? comment.trim() : "",
    });
  };

  const handleReport = async () => {
    if (!user) {
      navigate("/login", { state: { from: `/survey/${id}` } });
      return;
    }
    const { value: reason, isConfirmed } = await Swal.fire({
      title: "Report this survey",
      input: "textarea",
      inputLabel: "Tell us what seems inappropriate",
      inputPlaceholder: "Add a short explanation...",
      inputAttributes: { "aria-label": "Report reason", maxlength: 1000 },
      showCancelButton: true,
      confirmButtonText: "Send report",
      confirmButtonColor: "#177d67",
      inputValidator: (value) =>
        value.trim() ? undefined : "Please add a reason for your report.",
    });
    if (!isConfirmed) return;

    try {
      await axiosSecure.post("/reports", { surveyId: id, reason: reason.trim() });
      toast.success("Thank you. Your report has been sent to the admin team.");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to send your report.");
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (isError || !survey) {
    return (
      <div className="page-container survey-missing">
        <h1>Survey unavailable</h1>
        <p>This survey may have been removed or is no longer public.</p>
        <Link to="/allSurveys" className="button button--primary">Explore surveys</Link>
      </div>
    );
  }

  return (
    <div className="page-container survey-detail-page">
      <Link to="/allSurveys" className="back-link">← All surveys</Link>
      <div className="survey-detail-card">
        <div className="survey-detail-top">
          <span className="topic-pill">{survey.category || "Community"}</span>
          <button type="button" className="text-button" onClick={handleReport}>
            Report survey
          </button>
        </div>
        <h1>{survey.title}</h1>
        <div className="survey-detail-meta">
          <span>
            {deadline
              ? isClosed
                ? "Closed"
                : `Closes ${deadline.toLocaleDateString()}`
              : "Open"}
          </span>
          <span>{total} {total === 1 ? "response" : "responses"}</span>
        </div>
        <p className="survey-detail-description">{survey.description}</p>

        {canSeeResults && (
          <section className="survey-results" aria-label="Survey results">
            <h2>Community results</h2>
            <div className="result-row">
              <div><span>Yes</span><strong>{yes}</strong></div>
              <div className="response-bar">
                <span style={{ width: `${total ? (yes / total) * 100 : 0}%` }} />
              </div>
            </div>
            <div className="result-row">
              <div><span>No</span><strong>{no}</strong></div>
              <div className="response-bar response-bar--no">
                <span style={{ width: `${total ? (no / total) * 100 : 0}%` }} />
              </div>
            </div>
            {survey.questions?.length > 1 &&
              survey.questions.map((question) => {
                const questionYes = Number(question.yes) || 0;
                const questionNo = Number(question.no) || 0;
                const questionTotal = questionYes + questionNo;
                return (
                  <div className="question-result" key={question.id}>
                    <h3>{question.title}</h3>
                    <div className="question-result__legend">
                      <span>Yes {questionYes}</span>
                      <span>No {questionNo}</span>
                    </div>
                    <div className="response-bar">
                      <span
                        style={{
                          width: `${questionTotal ? (questionYes / questionTotal) * 100 : 0}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
          </section>
        )}

        {isClosed ? (
          <div className="survey-closed-note">
            This survey has closed. Thank you for your interest.
          </div>
        ) : alreadyVoted ? (
          <div className="survey-closed-note">
            Thanks for sharing your perspective.
            {myResponse.answers?.map((answer) => (
              <div className="my-answer" key={answer.questionId}>
                <span>{answer.question}</span>
                <strong>{answer.selectedValue}</strong>
              </div>
            )) || <strong> You responded {myResponse.selectedValue}.</strong>}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="vote-form">
            <h2>Share your perspective</h2>
            {questions.map((question, index) => (
              <fieldset className="vote-question" key={question.id || index}>
                <legend>{question.title || question.text || survey.title}</legend>
                <div className="vote-options">
                  {["Yes", "No"].map((option) => (
                    <label className="vote-option" key={option}>
                      <input
                        type="radio"
                        name={`vote-${question.id || index}`}
                        value={option}
                        checked={answersByQuestion[question.id] === option}
                        onChange={(event) =>
                          setAnswersByQuestion((current) => ({
                            ...current,
                            [question.id]: event.target.value,
                          }))
                        }
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            {isPro && (
              <label className="comment-field">
                Add a comment <span>(optional)</span>
                <textarea
                  value={comment}
                  maxLength={1000}
                  onChange={(event) => setComment(event.target.value)}
                  placeholder="Add context to your response..."
                />
              </label>
            )}
            {user ? (
              <button
                className="button button--primary"
                disabled={voteMutation.isPending}
              >
                {voteMutation.isPending ? "Submitting..." : "Submit response"}
              </button>
            ) : (
              <Link
                to="/login"
                state={{ from: `/survey/${id}` }}
                className="button button--primary"
              >
                Sign in to vote
              </Link>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default SurveyDetails;
