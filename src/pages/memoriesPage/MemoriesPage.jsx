// ===== IMPORTS =====
import Overview from "../../components/overview/Overview.jsx";
import { formatDate } from "../../utils/dates.js";
import { getAll } from "../../api/resources.js";
import { useFetch } from "../../hooks/useFetch.js";
import { imageSrc } from "../../api/Client.js";

// ===== CONSTANTS =====

// The color a card gets when it has no picture, picked by its id
const COLORS = ["#c9a99a", "#7f9a96", "#b9876a", "#8fa27a", "#8e9fb3", "#b08a6e"];

// ===== HELPERS =====

// Turns one item from the API into the shape a card in <Overview> expects
function toOverviewItem(memory) {
    return {
        id: memory.id,
        pageType: memory.pageType,
        image: imageSrc(memory.imageUrl),
        title: memory.title,
        subtitle: formatDate(memory.date),
        color: COLORS[memory.id % COLORS.length],
    };
}

function MemoriesPage() {

    // ===== DATA =====
    const { data: memories, loading, error } = useFetch(() => getAll("/memories"), []);

    // ===== RENDER =====
    return (
        <Overview
            pageType="memory"
            title="Memories"
            subtitle="The memories that shape your life"
            addLabel="Add memory"
            searchPlaceholder="Search for a memory"
            filters={["All"]}
            items={memories.map(toOverviewItem)}
            loading={loading}
            error={error}
        />
    );
}

export default MemoriesPage;
