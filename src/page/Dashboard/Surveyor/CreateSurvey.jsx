import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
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

const dateAfterToday = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().slice(0, 10);
};

const CreateSurvey = () => {
  const [questions, setQuestions] = useState([""]);
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const createSurvey = useMutation({
    mutationFn: async (survey) => {
      const { data } = await axiosSecure.post("/create", survey);
      return data;
    },
    onSuccess: () => {
      toast.success("Your survey has been published.");
      navigate("/dashboard/my-listings");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Unable to publish survey.");
    },
  });

  const updateQuestion = (index, value) => {
    setQuestions((current) =>
      current.map((question, questionIndex) =>
        questionIndex === index ? value : question
      )
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const cleanQuestions = questions.map((question) => question.trim());
    if (cleanQuestions.some((question) => !question)) {
      toast.error("Please complete each survey question.");
      return;
    }

    createSurvey.mutate({
      title: String(form.get("title")).trim(),
      description: String(form.get("description")).trim(),
      category: form.get("category"),
      deadline: form.get("deadline"),
      questions: cleanQuestions.map((title, index) => ({
        id: String(index + 1),
        title,
      })),
    });
  };

  return (
    <section className="dashboard-form-page">
      <header className="dashboard-page-heading">
        <p className="eyebrow">Surveyor workspace</p>
        <h1>Create a survey</h1>
        <p>Write a clear prompt and invite the community to share a response.</p>
      </header>
      <form className="dashboard-card page-form survey-builder" onSubmit={handleSubmit}>
        <label>
          Survey title
          <input
            name="title"
            minLength={5}
            maxLength={120}
            placeholder="What would you like to learn?"
            required
          />
        </label>
        <label>
          Description
          <textarea
            name="description"
            minLength={10}
            maxLength={1000}
            placeholder="Add a little context so participants understand the topic."
            required
          />
        </label>
        <div className="survey-builder__fields">
          <label>
            Category
            <select name="category" required defaultValue="">
              <option value="" disabled>Select a topic</option>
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
              min={dateAfterToday()}
              defaultValue={dateAfterToday()}
              required
            />
          </label>
        </div>
        <div className="question-builder">
          <div className="question-builder__heading">
            <div>
              <h2>Questions</h2>
              <p>Each question has Yes / No response options.</p>
            </div>
            <button
              type="button"
              className="button button--outline"
              disabled={questions.length >= 10}
              onClick={() => setQuestions((current) => [...current, ""])}
            >
              + Add question
            </button>
          </div>
          {questions.map((question, index) => (
            <div className="question-builder__row" key={index}>
              <label>
                Question {index + 1}
                <input
                  value={question}
                  maxLength={240}
                  onChange={(event) => updateQuestion(index, event.target.value)}
                  placeholder="Write a question participants can answer Yes or No"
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
                      current.filter((_, questionIndex) => questionIndex !== index)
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
            disabled={createSurvey.isPending}
          >
            {createSurvey.isPending ? "Publishing..." : "Publish survey"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default CreateSurvey;
