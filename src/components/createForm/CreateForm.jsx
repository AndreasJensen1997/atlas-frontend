import "./CreateForm.css";
import PageTransition from "../../components/PageTransition/PageTransition.jsx";
import { useNavigate, useParams } from "react-router-dom";
import PopUp from "../popUp/PopUp.jsx";
import { ApiError } from "../../api/Client.js";
import { create } from "../../api/resources.js";
import formConfigs from "../../utils/formConfigs.js";
import { useState } from "react";
import CreateFormField from "../createFormField/CreateFormField.jsx";
import PhotoField from "../createFormField/PhotoField.jsx";


function CreateForm({ pageType }) {

  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState({})

  const config = formConfigs[pageType]

  // The design puts the photo next to the description, so the textarea fields
  // are drawn in their own row, and everything else is drawn above it.
  const singleLineFields = config.fields.filter((field) => field.type !== "textarea");
  const textareaFields = config.fields.filter((field) => field.type === "textarea");


  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value })
  }


  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await create(config.apiPath, values)

      navigate(config.listPath);

    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Could not reach the server. Try again.");
      }
    } finally {
      setLoading(false);
    }

  }

  return (
    <>
      <PageTransition>
        {/* The header lives INSIDE the form container, so it shares its width and margins. */}
        <form onSubmit={handleSubmit} className="create-form-grid">

          {/* ===== HEADER ===== */}
          <div className="create-form-header">
            <h1 className="create-form-title">Create new {pageType}</h1>
            <p className="create-form-subtitle">Tell your story</p>
          </div>

          {/* ===== SINGLE-LINE FIELDS ===== */}
          {singleLineFields.map((field) => (
            <CreateFormField key={field.name} field={field} values={values} handleChange={handleChange} />
          ))}

          {/* ===== PHOTO + DESCRIPTION (side by side) ===== */}
          <div className="create-form-row">
            <PhotoField />
            {textareaFields.map((field) => (
              <CreateFormField key={field.name} field={field} values={values} handleChange={handleChange} />
            ))}
          </div>

          {error && <p className="create-form-error" role="alert">{error}</p>}


          {/* ===== ACTIONS ===== */}
          <div className="create-form-actions">
            <button
              type="submit"
              className="create-form-button create-form-button--primary"
              disabled={loading}
            >
              Create
            </button>
            <PopUp
              title={"Are you sure?"}
              text="Any unsaved progress will be deleted"
              returnPath={config.listPath}
            >
              <a className="create-form-button create-form-button--secondary">
                Cancel
              </a>
            </PopUp>
          </div>

        </form>
      </PageTransition >
    </>
  );
}

export default CreateForm;