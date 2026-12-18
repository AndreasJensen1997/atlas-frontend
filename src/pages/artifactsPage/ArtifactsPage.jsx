// ===== IMPORTS =====
import Overview from "../../components/overview/Overview.jsx";
import { getAll } from "../../api/resources.js";
import { useFetch } from "../../hooks/useFetch.js";
import { imageSrc } from "../../api/Client.js";

// ===== CONSTANTS =====

// The color a card gets when it has no picture, picked by its id
const COLORS = ["#c9a99a", "#7f9a96", "#b9876a", "#8fa27a", "#8e9fb3", "#b08a6e"];

// ===== HELPERS =====

// Turns one item from the API into the shape a card in <Overview> expects
function toOverviewItem(artifact) {
    return {
        id: artifact.id,
        image: imageSrc(artifact.imageUrl),
        subtitle: artifact.artifactType?.name ?? artifact.subtitle,
        pageType: artifact.pageType,
        title: artifact.title,
        color: COLORS[artifact.id % COLORS.length],
    };
}

function ArtifactsPage() {

    // ===== DATA =====
    const { data: artifacts, loading, error } = useFetch(() => getAll("/artifacts"), []);

    // ===== RENDER =====
    return (
        <Overview
            pageType="artifact"
            title="Artifacts"
            subtitle="The artifacts that shape your life"
            addLabel="Add artifact"
            searchPlaceholder="Search for an artifact"
            filters={["All"]}
            items={artifacts.map(toOverviewItem)}
            loading={loading}
            error={error}
        />
    );
}

export default ArtifactsPage;
