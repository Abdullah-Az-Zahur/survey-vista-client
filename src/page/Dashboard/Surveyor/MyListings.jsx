import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import LoadingSpinner from "../../../components/Shared/LoadingSpinner";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const MyListings = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { data: surveys = [], isLoading } = useQuery({
    queryKey: ["my-listings", user?.email],
    enabled: Boolean(user?.email),
    queryFn: async () => {
      const { data } = await axiosSecure.get(`/my-listings/${user.email}`);
      return data;
    },
  });

  const deleteSurvey = useMutation({
    mutationFn: async (id) => {
      await axiosSecure.delete(`/my-listings/${id}`);
    },
    onSuccess: async () => {
      toast.success("Survey deleted.");
      await queryClient.invalidateQueries({ queryKey: ["my-listings", user?.email] });
      await queryClient.invalidateQueries({ queryKey: ["surveys"] });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Unable to delete survey.");
    },
  });

  const handleDelete = async (survey) => {
    const { isConfirmed } = await Swal.fire({
      title: "Delete this survey?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete survey",
      confirmButtonColor: "#b54747",
    });
    if (isConfirmed) deleteSurvey.mutate(survey._id);
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <section>
      <header className="dashboard-page-heading dashboard-heading-row">
        <div>
          <p className="eyebrow">Surveyor workspace</p>
          <h1>My surveys</h1>
          <p>Manage your published surveys and review their responses.</p>
        </div>
        <Link to="/dashboard/create-survey" className="button button--primary">
          + Create survey
        </Link>
      </header>
      {surveys.length ? (
        <div className="table-scroll dashboard-card">
          <table className="data-table">
            <thead>
              <tr><th>Survey</th><th>Category</th><th>Responses</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {surveys.map((survey) => (
                <tr key={survey._id}>
                  <td>
                    <strong>{survey.title}</strong>
                    <small>{survey.description}</small>
                  </td>
                  <td>{survey.category}</td>
                  <td>{(Number(survey.yes) || 0) + (Number(survey.no) || 0)}</td>
                  <td><span className={`status-pill status-pill--${survey.status === "unpublish" ? "paused" : "active"}`}>{survey.status === "unpublish" ? "Unpublished" : "Published"}</span></td>
                  <td>
                    <div className="table-actions">
                      <Link to={`/dashboard/surveyor/surveys/${survey._id}`}>Responses</Link>
                      <Link to={`/dashboard/update-survey/${survey._id}`}>Edit</Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(survey)}
                        disabled={deleteSurvey.isPending}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <h2>Your first survey starts here.</h2>
          <p>Create a survey and invite the community to respond.</p>
          <Link to="/dashboard/create-survey" className="button button--primary">
            Create a survey
          </Link>
        </div>
      )}
    </section>
  );
};

export default MyListings;
