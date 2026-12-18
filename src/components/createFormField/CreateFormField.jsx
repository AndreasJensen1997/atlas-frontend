// ===== IMPORTS =====
import "./CreateFormField.css";

function CreateFormField({ field, values, handleChange, onSelect }) {

    // ===== SHARED VALUES =====
    const shared = {
        id: field.name,
        name: field.name,
        subtitle: field.subtitle,
        value: values[field.name] ?? "",
        onChange: handleChange,
        required: field.required,
        className: "create-form-input",
    };

    // ===== ELEMENT VARIABLE =====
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

    // ===== INPUT WIDTH VARIABLE =====
    const widthClass = field.type === "textarea" ? "" : "create-form-field--narrow";

    // ===== RENDER =====
    return (
        <div className={`create-form-field ${widthClass}`}>
            <label className="create-form-label" htmlFor={field.name}>{field.label}</label>
            {control}
        </div>
    );
}

export default CreateFormField;