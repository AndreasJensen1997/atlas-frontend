// ===== IMPORTS =====
import { useEffect, useRef, useState } from "react";
import "./CreateFormField.css";

// ===== CONSTANTS =====
const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

function PhotoField({ onChange, onError, existingUrl }) {

  // ===== STATE =====
  const [previewUrl, setPreviewUrl] = useState(null);
  const [dragging, setDragging] = useState(false);

  // ===== REFS =====
  const currentUrl = useRef(null);

  // ===== DERIVED VALUES =====
  const shown = previewUrl ?? existingUrl; // a new choice wins over the old picture

  // ===== EFFECTS =====
  useEffect(() => {
    return () => {
      if (currentUrl.current) URL.revokeObjectURL(currentUrl.current);
    };
  }, []);

  // ===== HELPERS =====

  // Frees the old preview from memory before showing the new one
  function updatePreview(url) {
    if (currentUrl.current) URL.revokeObjectURL(currentUrl.current);
    currentUrl.current = url;
    setPreviewUrl(url);
  }

  // ===== HANDLERS =====
  function handleSelect(selected) {
    if (!selected) return;
    if (!ALLOWED.includes(selected.type)) {
      onError("Only JPG, PNG or WebP images are allowed.");
      return;
    }
    if (selected.size > MAX_BYTES) {
      onError("The image is too large. Max 10 MB.");
      return;
    }
    onError("");
    updatePreview(URL.createObjectURL(selected));
    onChange(selected);
  }

  function handleRemove() {
    updatePreview(null);
    onChange(null);
  }

  // ===== RENDER =====
  return (
    <div className="create-form-field">
      <span className="create-form-label">PHOTO</span>
      <label
        className={`create-form-dropzone ${dragging ? "create-form-dropzone--active" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleSelect(e.dataTransfer.files[0]);
        }}
      >
        {shown ? (
          <img className="create-form-preview" src={shown} alt="Selected" />
        ) : (
          <>
            <svg width="38" height="34" aria-hidden="true" viewBox="0 0 38 34" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.4736 33.4952H22.7432C28.5509 33.4952 31.4557 33.4952 33.5417 32.1275C34.442 31.5379 35.2172 30.7766 35.8231 29.8871C37.2168 27.8401 37.2168 24.9875 37.2168 19.2858C37.2168 13.5842 37.2168 10.7316 35.8231 8.68463C35.2172 7.79514 34.442 7.0338 33.5417 6.44418C32.2019 5.564 30.5234 5.24952 27.9536 5.13787C26.7273 5.13787 25.6722 4.22606 25.4321 3.04442C25.2487 2.17889 24.772 1.40323 24.0827 0.848539C23.3934 0.29385 22.5338 -0.005852 21.649 8.65865e-05H15.5678C13.7293 8.65865e-05 12.1457 1.27476 11.7847 3.04442C11.5447 4.22606 10.4896 5.13787 9.26327 5.13787C6.69531 5.24952 5.01683 5.56586 3.67516 6.44418C2.77551 7.034 2.00091 7.79532 1.39563 8.68463C0 10.7316 0 13.5824 0 19.2858C0 24.9893 1.10915e-07 27.8383 1.39377 29.8871C1.99668 30.7728 2.77079 31.5339 3.67516 32.1275C5.76116 33.4952 8.66594 33.4952 14.4736 33.4952ZM18.6084 11.6731C14.3266 11.6731 10.8543 15.0803 10.8543 19.284C10.8543 23.4876 14.3285 26.9004 18.6084 26.9004C22.8883 26.9004 26.3625 23.4914 26.3625 19.2877C26.3625 15.0841 22.8883 11.6731 18.6084 11.6731ZM18.6084 14.7175C16.0405 14.7175 13.9563 16.7625 13.9563 19.2858C13.9563 21.8073 16.0405 23.8524 18.6084 23.8524C21.1764 23.8524 23.2605 21.8073 23.2605 19.2858C23.2605 16.7644 21.1764 14.7175 18.6084 14.7175ZM27.3953 13.1953C27.3953 12.3542 28.0894 11.6731 28.9472 11.6731H31.0128C31.8688 11.6731 32.5647 12.3542 32.5647 13.1953C32.5608 13.6026 32.3953 13.9918 32.1047 14.2772C31.814 14.5626 31.422 14.721 31.0146 14.7175H28.9472C28.7454 14.7194 28.5451 14.6816 28.3579 14.6062C28.1707 14.5308 28.0001 14.4192 27.856 14.2778C27.7119 14.1365 27.597 13.9681 27.518 13.7824C27.4389 13.5967 27.3973 13.3972 27.3953 13.1953Z" fill-rule="evenodd" clip-rule="evenodd" fill="#B17B53" />
            </svg>
            <span className="create-form-dropzone-text">Drag photo</span>
            <span className="create-form-dropzone-hint">or click to choose</span>
          </>
        )}
        <input
          className="create-form-file-input"
          type="file"
          name="photo"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => {
            handleSelect(e.target.files[0]);
            e.target.value = "";
          }}
        />
      </label>

      {shown && (
        <button type="button" className="create-form-remove-photo" onClick={handleRemove}>
          Remove photo
        </button>
      )}
    </div>
  );
}

export default PhotoField;
