// ===== IMPORTS =====
import "../createForm/CreateForm.css"; // the edit page reuses the create page's styles
import "./EditForm.css";
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import PageTransition from "../../components/PageTransition/PageTransition.jsx";
import PopUp from "../popUp/PopUp.jsx";
import formConfigs from "../../utils/formConfigs.js";
import CreateFormField from "../createFormField/CreateFormField.jsx";
import PhotoField from "../createFormField/PhotoField.jsx";
import { getOne, update, remove, create } from "../../api/resources.js";
import { ApiError, imageSrc, apiFetch } from "../../api/Client.js";
import { useFetch } from "../../hooks/useFetch.js";
import { uploadImage } from "../../api/images.js";
import MentionPicker from "../MentionPicker/MentionPicker.jsx";
import { getEverything, flattenPages } from "../../utils/allPages.js";
import { remapMentions } from "../../utils/mentions.js";
import { useToast } from "../Toast/useToast.js";
import { FormSkeleton } from "../Skeleton/SkeletonLayouts.jsx";


// ===== HELPERS =====

// Turns the item from the API into the form's starting values: only the form's fields, and never null
function toValues(item, config) {
    const values = {};
    config.fields.forEach((field) => {
        values[field.name] = item[field.name] ?? "";
    });
    return config.fromItem ? { ...values, ...config.fromItem(item) } : values;
}

// ===== ICON COMPONENT =====
function TrashIcon() {
    return (
        <svg width="16" height="18" viewBox="5.5 4 25.5 28.5" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path
                fill="currentColor"
                d="M10.7334 32.2C9.89003 32.2 9.16834 31.9 8.5683 31.2999C7.96826 30.6999 7.66772 29.9777 7.6667 29.1333V9.19998C7.23226 9.19998 6.86835 9.05278 6.57497 8.75838C6.28159 8.46398 6.13439 8.10006 6.13337 7.66664C6.13234 7.23322 6.27955 6.86931 6.57497 6.57491C6.87039 6.28051 7.2343 6.13331 7.6667 6.13331H13.8C13.8 5.69886 13.9472 5.33495 14.2416 5.04158C14.536 4.7482 14.8999 4.601 15.3334 4.59998H21.4667C21.9011 4.59998 22.2656 4.74718 22.56 5.04158C22.8544 5.33598 23.0011 5.69989 23 6.13331H29.1334C29.5678 6.13331 29.9322 6.28051 30.2266 6.57491C30.521 6.86931 30.6677 7.23322 30.6667 7.66664C30.6657 8.10006 30.5185 8.46449 30.2251 8.75991C29.9317 9.05533 29.5678 9.20202 29.1334 9.19998V29.1333C29.1334 29.9766 28.8333 30.6988 28.2333 31.2999C27.6333 31.901 26.9111 32.201 26.0667 32.2H10.7334ZM16.4266 25.625C16.72 25.3327 16.8667 24.9688 16.8667 24.5333V13.8C16.8667 13.3655 16.7195 13.0016 16.4251 12.7082C16.1307 12.4149 15.7668 12.2677 15.3334 12.2666C14.8999 12.2656 14.536 12.4128 14.2416 12.7082C13.9472 13.0037 13.8 13.3676 13.8 13.8V24.5333C13.8 24.9678 13.9472 25.3322 14.2416 25.6266C14.536 25.921 14.8999 26.0677 15.3334 26.0666C15.7668 26.0656 16.1312 25.9184 16.4266 25.625ZM22.56 25.625C22.8533 25.3327 23 24.9688 23 24.5333V13.8C23 13.3655 22.8528 13.0016 22.5584 12.7082C22.264 12.4149 21.9001 12.2677 21.4667 12.2666C21.0333 12.2656 20.6694 12.4128 20.375 12.7082C20.0806 13.0037 19.9334 13.3676 19.9334 13.8V24.5333C19.9334 24.9678 20.0806 25.3322 20.375 25.6266C20.6694 25.921 21.0333 26.0677 21.4667 26.0666C21.9001 26.0656 22.2645 25.9184 22.56 25.625Z"
            />
        </svg>
    );
}

// ===== EDIT FORM: LOADS THE ITEM =====

// Waits for the item, then shows the form. Split in two, so the form's useState can start from the item.
function EditForm({ pageType, id }) {

    // ===== DERIVED VALUES =====
    const config = formConfigs[pageType];

    // ===== DATA =====
    const { data: item, loading, error } = useFetch(
        () => {
            if (!config) return Promise.resolve(null);
            // The user is loaded from /users/current, everything else from /type/id
            return config.loadPath ? apiFetch(config.loadPath) : getOne(config.apiPath, id);
        },
        null,
        [config?.apiPath, id]
    );

    // ===== RENDER =====
    if (!config) return <p role="alert">Unknown type: {pageType}</p>;
   if (loading) return <FormSkeleton config={config} />;
    if (error) return <p role="alert">{error}</p>;
    return <EditFormBody pageType={pageType} id={id} item={item} config={config} name={item.title} />;
}

// ===== EDIT FORM BODY: THE FORM ITSELF =====
function EditFormBody({ pageType, id, item, config, name }) {

    // ===== HOOKS =====
    const navigate = useNavigate();
    const { showToast } = useToast();

    // ===== STATE =====
    const [values, setValues] = useState(toValues(item, config));
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [existingImageUrl, setExistingImageUrl] = useState(item.imageUrl);
    const [photo, setPhoto] = useState(null);
    const [selection, setSelection] = useState(null);
    const [pickerOpen, setPickerOpen] = useState(false);
    const [pendingMentions, setPendingMentions] = useState([]); // new links, created on Save
    const [removedIds, setRemovedIds] = useState([]); // saved links the user removed, deleted on Save

    // ===== REFS =====
    const uploadedUrl = useRef(null);

    // ===== DERIVED VALUES =====
    const singleLineFields = config.fields.filter((field) => field.type !== "textarea");
    const textareaFields = config.fields.filter((field) => field.type === "textarea");
    const hasMentions = config.hasMentions !== false; // pages have mentions, the user does not
    const label = config.singular ?? pageType;        // "profile" for the user, "chapter" for a chapter

    // ===== DATA =====
    const { data: savedMentions } = useFetch(
        () => (hasMentions ? apiFetch(`/mentions/owner/${pageType}/${id}`) : Promise.resolve([])),
        [],
        [pageType, id]
    );
    const { data: everything } = useFetch(
        () => (hasMentions ? getEverything() : Promise.resolve(null)),
        null,
        [hasMentions]
    );

    // Titles for the "→ Maya" part. The key looks like "person-5".
    const titles = everything
        ? Object.fromEntries(flattenPages(everything).map((p) => [`${p.type}-${p.id}`, p.title]))
        : {};

    const visibleSaved = (savedMentions ?? []).filter((m) => !removedIds.includes(m.id));
    const survivingSaved = hasMentions
        ? remapMentions(item.content, values.content, visibleSaved)
        : [];

    // ===== HANDLERS =====
    function handlePhotoChange(file) {
        setPhoto(file);
        uploadedUrl.current = null;
        if (!file) {
            setExistingImageUrl(null); // the old picture is removed too
        }
    }

    function handleChange(e) {
        const { name, value } = e.target;

        // When the text changes, the links not yet saved must move along with it
        if (name === "content") {
            setPendingMentions((prev) => remapMentions(values.content, value, prev));
        }
        setValues({ ...values, [name]: value });
    }

    function handleSelect(e) {
        const { value, selectionStart, selectionEnd } = e.target;

        let start = selectionStart;
        let end = selectionEnd;

        // Don't count spaces at the edges (" Maya " should become "Maya")
        while (start < end && /\s/.test(value[start])) start++;
        while (end > start && /\s/.test(value[end - 1])) end--;

        if (start === end) {
            setSelection(null); // nothing selected, just a blinking cursor
            return;
        }

        setSelection({
            startIndex: start,
            endIndex: end,
            selectedText: value.slice(start, end),
        });
    }

    function handlePick(page) {
        setPendingMentions((prev) => [...prev,
        {
            ...selection,
            targetType: page.type.toUpperCase(), // the backend wants PERSON, not person
            targetId: page.id,
            targetTitle: page.title, // only used to show it in the list
        },
        ]);
        setPickerOpen(false);
        setSelection(null);
        showToast("link", "Link created succesfully");
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            // The picture is unchanged, removed (null) or replaced by a new upload
            let imageUrl = existingImageUrl ?? null;
            if (photo) {
                if (!uploadedUrl.current) {
                    const { url } = await uploadImage(photo);
                    uploadedUrl.current = url; // reused if Save fails and the user tries again
                }
                imageUrl = uploadedUrl.current;
            }

            let payload = config.hasImage ? { ...values, imageUrl } : values;

            if (config.toPayload) {
                payload = config.toPayload(payload);
            }
            await update(config.apiPath, id, payload);

            // Move the saved links along with the text (or drop them if their words were edited)
            const oldText = item.content ?? "";
            const newText = values.content ?? "";
            const survivors = remapMentions(oldText, newText, visibleSaved);

            for (const m of visibleSaved) {
                const moved = survivors.find((s) => s.id === m.id);

                if (!moved) {
                    // Its words were edited, so the link has no place any more
                    await remove("/mentions", m.id);
                } else if (moved.startIndex !== m.startIndex) {
                    // Moved: create it at the new place, then delete the old one
                    await create("/mentions", {
                        ownerType: pageType.toUpperCase(),
                        ownerId: Number(id),
                        startIndex: moved.startIndex,
                        endIndex: moved.endIndex,
                        selectedText: moved.selectedText,
                        targetType: moved.targetType,
                        targetId: moved.targetId,
                    });
                    await remove("/mentions", m.id);
                }
            }
            // Delete the links the user removed
            for (const mentionId of removedIds) {
                await remove("/mentions", mentionId);
                setRemovedIds((prev) => prev.filter((x) => x !== mentionId));
            }
            // The page is saved, so the numbers now match the saved text. Now create the links.
            const savedText = values.content ?? "";
            for (const m of pendingMentions) {
                // Skip a link whose words were edited after it was made
                if (savedText.slice(m.startIndex, m.endIndex) !== m.selectedText) continue;

                await create("/mentions", {
                    ownerType: pageType.toUpperCase(),
                    ownerId: Number(id),
                    startIndex: m.startIndex,
                    endIndex: m.endIndex,
                    selectedText: m.selectedText,
                    targetType: m.targetType,
                    targetId: m.targetId,
                });
                // Created: remove it from the list, so a retry after a later error doesn't make it twice
                setPendingMentions((prev) => prev.filter((p) => p !== m));
            }
            navigate(`/detail/${pageType}/${id}`, { replace: true, });
            showToast("update", `"${item.title ?? item.name}" changed succesfully`);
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
            await remove(config.apiPath, id);
            navigate(`${config.listPath}`, {
                replace: true,
                state: {
                    message: `${label} deleted`,
                    variant: "delete",
                    subtitle: `Taking you back to your ${config.listPath}…`,
                    navigateTo: config.listPath,
                },


            });
            showToast("delete", `"${item.title ?? item.name}" deleted succesfully`);

        } catch (err) {
            if (err instanceof ApiError) {
                setError(err.message);
            } else {
                setError("Could not reach the server. Try again.");
            }
        }
    }

    // ===== RENDER =====
    return (
        <PageTransition>
            <form onSubmit={handleSubmit} className="create-form-grid">

                {/* ===== HEADER ===== */}
                <div className="create-form-header">
                    <h1 className="create-form-title">Edit {label}</h1>
                    <p className="create-form-subtitle">Change what you have written</p>
                </div>

                {/* ===== SINGLE-LINE FIELDS ===== */}
                {singleLineFields.map((field) => (
                    <CreateFormField key={field.name} field={field} values={values} handleChange={handleChange} />
                ))}

                {/* ===== PHOTO + DESCRIPTION (side by side) ===== */}
                <div className="create-form-row">
                    <PhotoField
                        existingUrl={imageSrc(existingImageUrl)}
                        onChange={handlePhotoChange}
                        onError={setError}
                    />
                    {textareaFields.map((field) => (
                        <CreateFormField key={field.name} field={field} values={values} handleChange={handleChange} onSelect={hasMentions ? handleSelect : undefined} />
                    ))}
                </div>

                {hasMentions && (
                    <>

                        {/* ===== LINK BAR ===== */}
                        {/* Always shown, so nothing jumps when text is highlighted */}
                        <div className={`mention-bar ${selection ? "mention-bar--active" : ""}`} aria-live="polite">
                            <svg className="mention-bar__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path
                                    d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"
                                    fill="currentColor"
                                />
                            </svg>
                            {selection ? (
                                <>
                                    <span className="mention-bar__text">
                                        Selected: <strong>“{selection.selectedText.slice(0, 40)}”</strong>
                                    </span>
                                    <button type="button" className="mention-bar__button" onClick={() => setPickerOpen(true)}>
                                        Link to a page
                                    </button>
                                </>
                            ) : (
                                <span className="mention-bar__text">Highlight some text above to link it to another page</span>
                            )}
                        </div>

                        {/* ===== LINKS IN THIS TEXT ===== */}
                        {(visibleSaved.length > 0 || pendingMentions.length > 0) && (
                            <section className="mention-list">
                                <h2 className="mention-list__title">LINKS IN THIS TEXT</h2>
                                <ul>
                                    {visibleSaved.map((m) => (
                                        <li key={`saved-${m.id}`} className="mention-list__item">
                                            <span className="mention-list__text">
                                                “{m.selectedText}” →{" "}
                                                {titles[`${m.targetType.toLowerCase()}-${m.targetId}`] ?? m.targetType}
                                                {!survivingSaved.some((s) => s.id === m.id) && (
                                                    <em> (text changed, link will be removed)</em>
                                                )}
                                            </span>
                                            <button className="remove-link-button" type="button" aria-label="Remove link"
                                                onClick={() => setRemovedIds((prev) => [...prev, m.id])}>
                                                <TrashIcon />
                                            </button>
                                        </li>
                                    ))}

                                    {pendingMentions.map((m, i) => (
                                        <li key={`new-${i}`} className="mention-list__item">
                                            <span className="mention-list__text">
                                                “{m.selectedText}” → {m.targetTitle} <em>(new)</em>
                                            </span>
                                            <button className="remove-link-button" type="button" aria-label="Remove link"
                                                onClick={() => setPendingMentions((prev) => prev.filter((_, j) => j !== i))}>
                                                <TrashIcon />
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {/* ===== LINK PICKER ===== */}
                        {pickerOpen && (
                            <MentionPicker
                                selectedText={selection.selectedText}
                                exclude={{ type: pageType, id }}
                                onPick={handlePick}
                                onClose={() => setPickerOpen(false)}
                            />
                        )}
                    </>
                )}



                {/* ===== ERRORS ===== */}
                {error && <p className="create-form-error" role="alert">{error}</p>}

                {/* ===== ACTIONS ===== */}
                <div className="create-form-actions">
                    <button
                        type="submit"
                        disabled={loading}
                        className="create-form-button create-form-button--primary"
                    >
                        {loading ? "Saving changes..." : "Save changes"}
                    </button>
                    <PopUp
                        title="Are you sure?"
                        text="Any unsaved changes will be lost"
                        returnPath={config.listPath}
                    >
                        <button type="button" className="create-form-button create-form-button--secondary">
                            Cancel
                        </button>
                    </PopUp>
                </div>

                {/* ===== DELETE ===== */}
                {config.canDelete !== false && (
                    <section className="edit-form-danger">
                        <div>
                            <h2>Delete this {label}</h2>
                            <p>This removes the page and every link that points to it. It cannot be undone.</p>
                        </div>
                        <PopUp
                            title={`Delete "${name}"?`}
                            text="This action cannot be undone."
                            action={handleDelete}
                        >
                            <button type="button" className="create-form-button create-form-button--danger">
                                Delete {label}
                            </button>
                        </PopUp>
                    </section>
                )}
            </form>
        </PageTransition>
    );
}

export default EditForm;
