import Overview from "../../components/overview/Overview.jsx";
import { useFetch } from "../../hooks/useFetch.js";
import { getAll } from "../../api/resources.js";
import { simpleDate } from "../../utils/dates.js";
import { imageSrc } from "../../api/Client.js";



const COLORS = ["#c9a99a", "#7f9a96", "#b9876a", "#8fa27a", "#8e9fb3", "#b08a6e"];

// Translates one ChapterResponseDTO into the shape a card in <Overview> expects.
function toOverviewItem(story) {
    return {
        id: story.id,
        pageType: story.pageType,
        image: imageSrc(story.imageUrl),
        title: story.title,
        subtitle: simpleDate(story.startDate, story.endDate),
        color: COLORS[story.id % COLORS.length],
    };
}

function StoriesPage() {
    const { data: stories, loading, error } = useFetch(() => getAll("/stories"), []);

    return (
        <Overview
            pageType="story"
            title="Stories"
            subtitle="The stories that shape your life"
            addLabel="Add story"
            searchPlaceholder="Search for a story"
            filters={["All"]}
            items={stories.map(toOverviewItem)}
            loading={loading}
            error={error}
        />
    );
}

export default StoriesPage;