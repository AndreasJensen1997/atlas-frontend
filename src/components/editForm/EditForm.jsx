import "../createForm/CreateForm.css";   // the edit page looks like the create page, so it reuses its styles
import "./EditForm.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageTransition from "../../components/PageTransition/PageTransition.jsx";
import PopUp from "../popUp/PopUp.jsx";
import formConfigs from "../../utils/formConfigs.js";
import CreateFormField from "../createFormField/CreateFormField.jsx";
import PhotoField from "../createFormField/PhotoField.jsx";
import { getOne, update,remove } from "../../api/resources.js";
import { ApiError } from "../../api/Client.js";
import { useFetch } from "../../hooks/useFetch.js";


// ===== HELPER =====
// Turns the item from the API into the `values` the form starts with:
// only the fields the form has, and never null (an <input> must not get null).
function toValues(item, config) {
    const values = {};
    config.fields.forEach((field) => {
        values[field.name] = item[field.name] ?? "";
    });
    return values;
}


// ===== PART 1: fetches the item =====
// This part only waits for the data. It does not know what the form looks like.
function EditForm({ pageType, id }) {

    const config = formConfigs[pageType]

    const { data: item, loading, error } = useFetch(
        () => (config ? getOne(config.apiPath, id) : Promise.resolve(null)),
        null,
        [config?.apiPath, id]
    );

    // The checks, in this order. They come AFTER the hook.
    if (!config) return <p role="alert">Unknown type: {pageType}</p>;
    if (loading) return <p>Loading…</p>;
    if (error) return <p role="alert">{error}</p>;

    // Only now is the item here, so the form can be shown.
    return <EditFormBody pageType={pageType} id={id} item={item} config={config} />;
}


// ===== PART 2: the form itself =====
// This part is only created AFTER the item has arrived, so useState can start from it.
function EditFormBody({ pageType, id, item, config }) {

    const navigate = useNavigate();
    const [values, setValues] = useState(toValues(item, config))   // starts with the item's values
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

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
            await update(config.apiPath, id, values)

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

    async function handleDelete() {
       
        try {
             await remove(config.apiPath, id)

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
                <form onSubmit={handleSubmit} className="create-form-grid">

                    {/* ===== HEADER ===== */}
                    <div className="create-form-header">
                        <h1 className="create-form-title">Edit {pageType}</h1>
                        <p className="create-form-subtitle">Change what you have written</p>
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
                            disabled={loading}
                            className="create-form-button create-form-button--primary"
                        >
                            Save changes
                        </button>
                        <PopUp
                            title={"Are you sure?"}
                            text="Any unsaved changes will be lost"
                            returnPath={config.listPath}
                        >
                            <a className="create-form-button create-form-button--secondary">
                                Cancel
                            </a>
                        </PopUp>
                    </div>

                    {/* ===== DELETE ===== */}
                    <section className="edit-form-danger">
                        <div>
                            <h2>Delete this {pageType}</h2>
                            <p>This removes the page and every link that points to it. It cannot be undone.</p>
                        </div>
                        <PopUp
                            title={`Delete this ${pageType}?`}
                            text="This cannot be undone."
                            action={handleDelete}
                        >
                            <button type="button" className="create-form-button create-form-button--danger" >
                                Delete {pageType}
                            </button>
                        </PopUp>
                    </section>

                </form>
            </PageTransition>
        </>
    );
}

export default EditForm;