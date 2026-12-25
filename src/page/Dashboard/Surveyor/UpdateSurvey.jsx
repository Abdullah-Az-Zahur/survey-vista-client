import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import LoadingSpinner from "../../../components/Shared/LoadingSpinner";
import useAxiosPublic from "../../../hooks/useAxiosPublic";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const categories = [
  "Customer Satisfaction",
  "Employee Engagement",
  "Market Research",
  "Product Feedback",
  "Event Feedback",
  "Health and Wellness",
  "Educational Feedback",
  "Brand Awareness",
  "Community and Social Research",
  "User Experience (UX)",
];

const toDateInput = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
};

const UpdateSurvey = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const axiosPublic = useAxiosPublic();
  const axiosSecure = useAxiosSecure();
  const [questions, setQuestions] = useState([]);

  const { data: survey, isLoading, isError } = useQuery({
    queryKey: ["survey", id],
    queryFn: async () => {
      const { data } = await axiosPublic.get(`/survey/${id}`);
      return data;
    },
  });

  useEffect(() => {
    if (survey) {
      setQuestions(
        survey.questions?.length
          ? survey.questions.map((question, index) => ({
              id: String(question.id || index + 1),
              title: question.title || question.text || "",
            }))
          : [{ id: "1", title: survey.title }]
      );
    }
  }, [survey]);

  const updateSurvey = useMutation({
    mutationFn: async (updatedSurvey) => {
      const { data } = await axiosSecure.patch(`/survey/${id}`, updatedSurvey);
      return data;
    },
    onSuccess: async () => {
      toast.success("Survey updated.");
      await queryClient.invalidateQueries({ queryKey: ["survey", id] });
      await queryClient.invalidateQueries({ queryKey: ["surveys"] });
      navigate("/dashboard/my-listings");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Unable to update survey.");
    },
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const cleanQuestions = questions.map((question) => ({
      ...question,
      title: question.title.trim(),
    }));
    if (cleanQuestions.some((question) => !question.title)) {
      toast.error("Please complete each survey question.");
      return;
    }

    updateSurvey.mutate({
      title: String(form.get("title")).trim(),
      description: String(form.get("description")).trim(),
      category: form.get("category"),
      deadline: form.get("deadline"),
      questions: cleanQuestions,
    });
  };

  if (isLoading) return <LoadingSpinner />;
  if (isError || !survey) {
    return <div className="empty-state">This survey could not be loaded.</div>;
  }

  return (
    <section className="dashboard-form-page">
      <header className="dashboard-page-heading">
        <p className="eyebrow">Surveyor workspace</p>
        <h1>Edit survey</h1>
        <p>Make changes to the survey details and questions.</p>
      </header>
      <form className="dashboard-card page-form survey-builder" onSubmit={handleSubmit}>
        <label>
          Survey title
          <input
            name="title"
            defaultValue={survey.title}
            minLength={5}
            maxLength={120}
            required
          />
        </label>
        <label>
          Description
          <textarea
            name="description"
            defaultValue={survey.description}
            minLength={10}
            maxLength={1000}
            required
          />
        </label>
        <div className="survey-builder__fields">
          <label>
            Category
            <select name="category" defaultValue={survey.category} required>
              {categories.map((category) => (
                <option value={category} key={category}>{category}</option>
              ))}
            </select>
          </label>
          <label>
            Deadline
            <input
              name="deadline"
              type="date"
              min={new Date().toISOString().slice(0, 10)}
              defaultValue={toDateInput(survey.deadline)}
              required
            />
          </label>
        </div>
        <div className="question-builder">
          <div className="question-builder__heading">
            <div>
              <h2>Questions</h2>
              <p>Response counts are preserved when questions are updated.</p>
            </div>
            <button
              type="button"
              className="button button--outline"
              disabled={questions.length >= 10}
              onClick={() =>
                setQuestions((current) => [
                  ...current,
                  { id: crypto.randomUUID(), title: "" },
                ])
              }
            >
              + Add question
            </button>
          </div>
          {questions.map((question, index) => (
            <div className="question-builder__row" key={question.id}>
              <label>
                Question {index + 1}
                <input
                  value={question.title}
                  maxLength={240}
                  onChange={(event) =>
                    setQuestions((current) =>
                      current.map((item, itemIndex) =>
                        itemIndex === index
                          ? { ...item, title: event.target.value }
                          : item
                      )
                    )
                  }
                  required
                />
              </label>
              <span className="question-options">Yes <span>·</span> No</span>
              {questions.length > 1 && (
                <button
                  type="button"
                  className="text-button"
                  onClick={() =>
                    setQuestions((current) =>
                      current.filter((item) => item.id !== question.id)
                    )
                  }
                >
                  Remove
                </button>
              )}
            </div>
          ))}
        </div>
        <div className="form-actions">
          <button
            className="button button--primary"
            disabled={updateSurvey.isPending}
          >
            {updateSurvey.isPending ? "Saving..." : "Save changes"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default UpdateSurvey;
