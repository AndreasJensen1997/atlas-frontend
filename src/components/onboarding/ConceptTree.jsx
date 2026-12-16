import AtlasTreeDiagram from "./AtlasTreeDiagram.jsx";

// Your diagram for wide screens (it draws itself in), and a simple stacked version for phones,
// where the diagram's text would be far too small to read.
function ConceptTree() {
    return (
        <div className="ob-tree">
            <AtlasTreeDiagram className="ob-tree__svg"/>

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
