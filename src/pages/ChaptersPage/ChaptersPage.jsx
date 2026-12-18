import Overview from "../../components/overview/Overview.jsx";
import { getAll } from "../../api/resources.js";
import { useFetch } from "../../hooks/useFetch.js";
import { yearRange } from "../../utils/dates.js";
import { imageSrc } from "../../api/Client.js";


// The API has no images yet, so each card gets a color based on its id.
const COLORS = ["#c9a99a", "#7f9a96", "#b9876a", "#8fa27a", "#8e9fb3", "#b08a6e"];

// Translates one ChapterResponseDTO into the shape a card in <Overview> expects.
function toOverviewItem(chapter) {
    return {
        id: chapter.id,
        image: imageSrc(chapter.imageUrl),
        pageType: chapter.pageType,
        title: chapter.title,
        subtitle: yearRange(chapter.startDate, chapter.endDate) || chapter.subtitle,
        color: COLORS[chapter.id % COLORS.length],
    };
}

function ChaptersPage() {
    const { data: chapters, loading, error } = useFetch(() => getAll("/chapters"), []);

    return (
        <Overview
            pageType="chapter"
            title="Chapters"
            subtitle="The chapters that shape your life"
            addLabel=" Add chapter"
            searchPlaceholder="Search for a chapter"
            filters={["All"]}
            items={chapters.map(toOverviewItem)}
            loading={loading}
            error={error}
        />
    );
}

export default ChaptersPage;