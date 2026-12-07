import Overview from "../../components/overview/Overview.jsx";

// Midlertidig mock-data. Erstattes med data fra API'et senere.
const people = [
    {id: 1, title: "Daniel", subtitle: "1997 - 2005", group: "Family", color: "#c9a99a"},
    {id: 2, title: "Trine ", subtitle: "2005 - 2014", group: "Friends", color: "#7f9a96"},
    {id: 3, title: "Jimmi", subtitle: "2012 - 2013", group: "Friends", color: "#b9876a"},

];

function PeoplePage() {
    return (
        <Overview
            title="People"
            subtitle="The people that shape your life"
            addLabel="+ Add person"
            searchPlaceholder="Search for a person"
            filters={["All", "Family", "Friends"]}
            items={people}
        />
    );
}

export default PeoplePage;