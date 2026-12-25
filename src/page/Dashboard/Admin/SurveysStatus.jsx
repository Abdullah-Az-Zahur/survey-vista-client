import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import LoadingSpinner from "../../../components/Shared/LoadingSpinner";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const SurveysStatus = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { data: surveys = [], isLoading } = useQuery({
    queryKey: ["admin-surveys"],
    queryFn: async () => {
      const { data } = await axiosSecure.get("/admin/surveys");
      return data;
    },
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status, feedback }) => {
      const { data } = await axiosSecure.patch(`/survey/${id}/status`, {
        status,
        feedback,
      });
      return data;
    },
    onSuccess: async () => {
      toast.success("Survey status updated.");
      await queryClient.invalidateQueries({ queryKey: ["admin-surveys"] });
      await queryClient.invalidateQueries({ queryKey: ["surveys"] });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Unable to update survey status.");
    },
  });

  const handleModeration = async (survey) => {
    const shouldUnpublish = survey.status !== "unpublish";
    let feedback = "";

    if (shouldUnpublish) {
      const result = await Swal.fire({
        title: "Unpublish survey",
        text: "Give the survey creator clear feedback about this decision.",
        input: "textarea",
        inputLabel: "Required feedback",
        inputPlaceholder: "Explain why this survey is being unpublished...",
        inputAttributes: { "aria-label": "Required feedback", maxlength: 1000 },
        showCancelButton: true,
        confirmButtonText: "Unpublish survey",
        confirmButtonColor: "#b54747",
        inputValidator: (value) =>
          value.trim() ? undefined : "Feedback is required before unpublishing.",
      });
      if (!result.isConfirmed) return;
      feedback = result.value.trim();
    } else {
      const result = await Swal.fire({
        title: "Publish this survey?",
        text: "The survey will become visible to participants.",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Publish",
        confirmButtonColor: "#177d67",
      });
      if (!result.isConfirmed) return;
    }

    updateStatus.mutate({
      id: survey._id,
      status: shouldUnpublish ? "unpublish" : "publish",
      feedback,
    });
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <section>
      <header className="dashboard-page-heading">
        <p className="eyebrow">Admin workspace</p>
        <h1>Survey moderation</h1>
        <p>Review submissions and share feedback when a survey is unpublished.</p>
      </header>
      {surveys.length ? (
        <div className="table-scroll dashboard-card">
          <table className="data-table">
            <thead>
              <tr><th>Survey</th><th>Surveyor</th><th>Status</th><th>Feedback</th><th>Action</th></tr>
            </thead>
            <tbody>
              {surveys.map((survey) => (
                <tr key={survey._id}>
                  <td><strong>{survey.title}</strong><small>{survey.category}</small></td>
                  <td>{survey.surveyor?.email || "—"}</td>
                  <td>
                    <span className={`status-pill status-pill--${survey.status === "unpublish" ? "paused" : "active"}`}>
                      {survey.status === "unpublish" ? "Unpublished" : "Published"}
                    </span>
                  </td>
                  <td>{survey.feedback || "—"}</td>
                  <td>
                    <button
                      className="button button--outline button--compact"
                      type="button"
                      disabled={updateStatus.isPending}
                      onClick={() => handleModeration(survey)}
                    >
                      {survey.status === "unpublish" ? "Publish" : "Unpublish"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">No surveys have been submitted for review.</div>
      )}
    </section>
  );
};

export default SurveysStatus;
