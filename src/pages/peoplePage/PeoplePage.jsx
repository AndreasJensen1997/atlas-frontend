// ===== IMPORTS =====
import Overview from "../../components/overview/Overview.jsx";
import { useFetch } from "../../hooks/useFetch.js";
import { getAll } from "../../api/resources.js";
import { imageSrc } from "../../api/Client.js";

// ===== CONSTANTS =====

// The color a card gets when it has no picture, picked by its id
const COLORS = ["#c9a99a", "#7f9a96", "#b9876a", "#8fa27a", "#8e9fb3", "#b08a6e"];

// ===== HELPERS =====

// Turns one item from the API into the shape a card in <Overview> expects
function toOverviewItem(person) {
    return {
        id: person.id,
        name: person.name,
        image: imageSrc(person.imageUrl),
        relation: person.relation,
        color: COLORS[person.id % COLORS.length],
    };
}

function PeoplePage() {

    // ===== DATA =====
    const { data: people, loading, error } = useFetch(() => getAll("/persons"), []);

    // ===== RENDER =====
    return (
        <Overview
            pageType="person"
            title="People"
            subtitle="The people that shape your life"
            addLabel="Add person"
            searchPlaceholder="Search for a person"
            filters={["All", "Family", "Friends"]}
            items={people.map(toOverviewItem)}
            loading={loading}
            error={error}
        />
    );
}

export default PeoplePage;
