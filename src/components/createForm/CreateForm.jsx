// ===== IMPORTS =====
import "./CreateForm.css";
import PageTransition from "../../components/PageTransition/PageTransition.jsx";
import { useNavigate } from "react-router-dom";
import PopUp from "../popUp/PopUp.jsx";
import { ApiError } from "../../api/Client.js";
import { create } from "../../api/resources.js";
import formConfigs from "../../utils/formConfigs.js";
import { useState, useRef } from "react";
import CreateFormField from "../createFormField/CreateFormField.jsx";
import PhotoField from "../createFormField/PhotoField.jsx";
import { uploadImage } from "../../api/images.js";
import { useToast } from "../Toast/useToast.js";


function CreateForm({ pageType }) {

  // ===== HOOKS =====
  const navigate = useNavigate();
  const { showToast } = useToast();

  // ===== STATE =====
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState({});
  const [photo, setPhoto] = useState(null);

  // ===== REFS =====
  const uploadedUrl = useRef(null); // reused if the upload worked but creating failed

  // ===== DERIVED VALUES =====
  const config = formConfigs[pageType];
  const singleLineFields = config.fields.filter((field) => field.type !== "textarea");
  const textareaFields = config.fields.filter((field) => field.type === "textarea");

  // ===== HANDLERS =====
  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      let payload = values;
      if (config.hasImage && photo) {
        if (!uploadedUrl.current) {
          const { url } = await uploadImage(photo);
          uploadedUrl.current = url;
        }
        payload = { ...values, imageUrl: uploadedUrl.current };
      }
      if (config.toPayload) {
        payload = config.toPayload(payload);
      }
      const created = await create(config.apiPath, payload);
      navigate(`/detail/${pageType}/${created.id}`, { replace: true });
      showToast("create", `"${created.title ?? created.name}" successfully created`);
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

  // ===== RENDER =====
  return (
    <PageTransition>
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
          {config.hasImage && (
            <PhotoField
              onChange={(f) => { setPhoto(f); uploadedUrl.current = null; }}
              onError={setError}
            />
          )}
          {textareaFields.map((field) => (
            <CreateFormField key={field.name} field={field} values={values} handleChange={handleChange} />
          ))}
        </div>

        {/* ===== ERRORS ===== */}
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
            title="Are you sure?"
            text="Any unsaved progress will be deleted"
            returnPath={config.listPath}
          >
            <button type="button" className="create-form-button create-form-button--secondary">
              Cancel
            </button>
          </PopUp>
        </div>
      </form>
    </PageTransition>
  );
}

export default CreateForm;
