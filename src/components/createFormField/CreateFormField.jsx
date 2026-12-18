// ===== IMPORTS =====
import "./CreateFormField.css";

function CreateFormField({ field, values, handleChange, onSelect }) {

    // ===== DERIVED VALUES =====

    // Props every kind of field gets
    const shared = {
        id: field.name,
        name: field.name,
        value: values[field.name] ?? "",
        onChange: handleChange,
        required: field.required,
        className: "create-form-input",
    };

    const widthClass = field.type === "textarea" ? "" : "create-form-field--narrow";

    let control;

    switch (field.type) {
        case "textarea":
            control = <textarea {...shared} className="create-form-input create-form-textarea" onSelect={onSelect} />;
            break;
        case "select":
            control = (
                <select {...shared}>
                    <option value="">Choose…</option>
                    {field.options.map((option) => (
                        <option key={option} value={option}>{option}</option>
                    ))}
                </select>
            );
            break;
        default:
            control = <input type={field.type} {...shared} />;
    }

    // ===== RENDER =====
    return (
        <div className={`create-form-field ${widthClass}`}>
            <label className="create-form-label" htmlFor={field.name}>{field.label}</label>
            {control}
        </div>
    );
}

export default CreateFormField;
