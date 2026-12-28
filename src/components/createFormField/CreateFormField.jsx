// ===== IMPORTS =====
import "./CreateFormField.css";
import { useRef } from "react";

  // A list of single-line inputs. The value is an array of strings, e.g. ["Music", "Film"]
    function ListInput({ field, items, handleChange }) {
        const inputs = useRef([]);

        // Sends the new array up, in the same shape as a normal input event
        function setItems(newItems) {
            handleChange({ target: { name: field.name, value: newItems } });
        }

        function changeItem(index, text) {
            setItems(items.map((item, i) => (i === index ? text : item)));
        }

        function addItem() {
            setItems([...items, ""]);
            // wait until the new input exists, then put the cursor in it
            setTimeout(() => inputs.current[items.length]?.focus(), 0);
        }

        function removeItem(index) {
            const rest = items.filter((_, i) => i !== index);
            setItems(rest.length ? rest : [""]); // always keep one empty input
        }

        function handleKeyDown(event) {
            if (event.key === "Enter") {
                event.preventDefault(); // Enter must not submit the whole form
                addItem();
            }
        }

        return (
            <div className="list-input">
                {items.map((item, index) => (
                    <div key={index} className="list-input-row">
                        <input
                            ref={(element) => (inputs.current[index] = element)}
                            className="create-form-input"
                            value={item}
                            onChange={(e) => changeItem(index, e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder={`Item ${index + 1}`}
                        />
                        <button
                            type="button"
                            className="list-input-remove"
                            onClick={() => removeItem(index)}
                            aria-label={`Remove item ${index + 1}`}
                        >
                            ×
                        </button>
                    </div>
                ))}
                <button type="button" className="list-input-add" onClick={addItem}>
                    + Add item
                </button>
            </div>
        );
    }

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
        case "list":
            control = <ListInput field={field} items={values[field.name] ?? [""]} handleChange={handleChange} />;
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
