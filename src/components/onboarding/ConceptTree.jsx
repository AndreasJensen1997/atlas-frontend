// ===== IMPORTS =====
import AtlasTreeDiagram from "./AtlasTreeDiagram.jsx";

// The diagram on wide screens, and a simple stacked list on phones, where the diagram's text is too small
function ConceptTree() {

    // ===== RENDER =====
    return (
        <div className="ob-tree">

            {/* ===== DIAGRAM (WIDE SCREENS) ===== */}
            <AtlasTreeDiagram className="ob-tree__svg" />

            {/* ===== LIST (PHONES) ===== */}
            <ol className="ob-tree__stack">
                <li className="ob-tree__node">
                    <strong>Chapter</strong>
                    <span>A period of your life</span>
                </li>
                <li className="ob-tree__node">
                    <strong>Story</strong>
                    <span>A few days to several months</span>
                </li>
                <li className="ob-tree__node">
                    <strong>Memory</strong>
                    <span>A single moment</span>
                </li>
                <li className="ob-tree__node ob-tree__node--row">
                    <span className="ob-tree__chip">Person</span>
                    <span className="ob-tree__chip">Place</span>
                    <span className="ob-tree__chip">Artifact</span>
                    <span className="ob-tree__caption">What every memory can link to</span>
                </li>
            </ol>
        </div>
    );
}

export default ConceptTree;
