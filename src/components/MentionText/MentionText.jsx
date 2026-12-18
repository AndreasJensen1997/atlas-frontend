// ===== IMPORTS =====
import { Link } from "react-router-dom";
import { splitIntoParts } from "../../utils/mentions.js";
import "./MentionText.css";

function MentionText({ content, mentions }) {

    // ===== DERIVED VALUES =====
    const parts = splitIntoParts(content, mentions);

    // ===== RENDER =====
    return (
        <p>
            {parts.map((part, index) =>
                part.mention ? (
                    <Link
                        key={index}
                        className="mention-text-link"
                        to={`/detail/${part.mention.targetType.toLowerCase()}/${part.mention.targetId}`}
                    >
                        {part.text}
                    </Link>
                ) : (
                    <span key={index}>{part.text}</span>
                )
            )}
        </p>
    );
}

export default MentionText;
