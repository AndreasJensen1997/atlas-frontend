import { Link } from "react-router-dom";
import { splitIntoParts } from "../../utils/mentions.js";
import "../MentionText/MentionText.css"

function MentionText({ content, mentions }) {
    const parts = splitIntoParts(content, mentions);

    return (
        <p>
            {parts.map((part, index) =>
                part.mention ? (
                    <Link className="test"
                        key={index}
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