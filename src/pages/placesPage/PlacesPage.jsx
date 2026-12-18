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
function toOverviewItem(place) {
    return {
        id: place.id,
        name: place.name,
        image: imageSrc(place.imageUrl),
        address: place.address,
        color: COLORS[place.id % COLORS.length],
    };
}

function PlacesPage() {

    // ===== DATA =====
    const { data: places, loading, error } = useFetch(() => getAll("/places"), []);

    // ===== RENDER =====
    return (
        <Overview
            pageType="place"
            title="Places"
            subtitle="The places that shape your life"
            addLabel="Add place"
            searchPlaceholder="Search for a place"
            filters={["All"]}
            items={places.map(toOverviewItem)}
            loading={loading}
            error={error}
        />
    );
}

export default PlacesPage;
