import Overview from "../../components/overview/Overview.jsx";
import { getAll } from "../../api/resources.js";
import { useFetch } from "../../hooks/useFetch.js";
import { imageSrc } from "../../api/Client.js";


// The API has no images yet, so each card gets a color based on its id.
const COLORS = ["#c9a99a", "#7f9a96", "#b9876a", "#8fa27a", "#8e9fb3", "#b08a6e"];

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
    const { data: artifacts, loading, error } = useFetch(() => getAll("/artifacts"), []);

    return (
        <Overview
            pageType="artifact"
            title="Artifacts"
            subtitle="The artifacts that shape your life"
            addLabel="Add artifact"
            searchPlaceholder="Search for a artifact"
            filters={["All"]}
            items={artifacts.map(toOverviewItem)}
            loading={loading}
            error={error}
        />
    );
}

export default ArtifactsPage;