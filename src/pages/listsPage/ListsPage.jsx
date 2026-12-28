import Overview from "../../components/overview/Overview.jsx";
import { getAll } from "../../api/resources.js";
import { useFetch } from "../../hooks/useFetch.js";
import { imageSrc } from "../../api/Client.js";
import { yearRange } from "../../utils/dates.js";



// The color a card gets when it has no picture, picked by its id
const COLORS = ["#c9a99a", "#7f9a96", "#b9876a", "#8fa27a", "#8e9fb3", "#b08a6e"];

// ===== HELPERS =====

// Turns one item from the API into the shape a card in <Overview> expects
function toOverviewItem(list) {
    return {
        id: list.id,
        image: imageSrc(list.imageUrl),
        pageType: list.pageType,
        title: list.title,
        subtitle: yearRange(list.startDate, list.endDate) || list.subtitle,
        color: COLORS[list.id % COLORS.length],
    };
}

function ListsPage() {
    // ===== DATA =====
    const { data: lists, loading, error } = useFetch(() => getAll("/entity-lists"), []);

    // ===== RENDER =====
    return (
        <Overview
            pageType="entityList"
            title="Lists"
            subtitle="The lists that shape your life"
            addLabel="Add list"
            searchPlaceholder="Search for a list"
            filters={["All"]}
            items={lists.map(toOverviewItem)}
            loading={loading}
            error={error}
        />
    )
}

export default ListsPage;
