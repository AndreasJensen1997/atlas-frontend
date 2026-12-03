function CreateFormField({ field, values, handleChange }) {

    // 1. Things all three elements share
    const shared = {
        id: field.name,
        name: field.name,
        subtitle: field.subtitle,
        value: values[field.name] ?? "",
        onChange: handleChange,
        required: field.required,
        className: "create-form-input",
    };

    // 2. Decide WHICH element, and store it in a variable
    let control;

    switch (field.type) {
        case "textarea":
            // className comes AFTER the spread, so it replaces the shared one
            control = <textarea {...shared} className="create-form-input create-form-textarea" />;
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

    // Single-line fields are kept narrow. A textarea needs the full width of its column.
    const widthClass = field.type === "textarea" ? "" : "create-form-field--narrow";

    // 3. The return only places the finished piece
    return (
        <div className={`create-form-field ${widthClass}`}>
            <label className="create-form-label" htmlFor={field.name}>{field.label}</label>
            {control}
        </div>
    );
}

export default CreateFormField;