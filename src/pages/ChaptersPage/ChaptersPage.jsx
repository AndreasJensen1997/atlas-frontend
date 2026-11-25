import Overview from "../../components/overview/Overview.jsx";

// Midlertidig mock-data. Erstattes med data fra API'et senere.
const chapters = [
    {id: 1, title: "Early life", subtitle: "1997 - 2005", group: "Family", color: "#c9a99a"},
    {id: 2, title: "High school", subtitle: "2005 - 2014", group: "Friends", color: "#7f9a96"},
    {id: 3, title: "Years in china", subtitle: "2012 - 2013", group: "Friends", color: "#b9876a"},
    {id: 4, title: "College", subtitle: "2014 - 2017", group: "Friends", color: "#8fa27a"},
    {id: 5, title: "College", subtitle: "2014 - 2017", group: "Friends", color: "#8fa27a"},
    {id: 6, title: "College", subtitle: "2014 - 2017", group: "Friends", color: "#8fa27a"},
];

function ChaptersPage() {
    return (
        <Overview
            title="Chapters"
            subtitle="The chapters that shape your life"
            addLabel="Add chapter"
            searchPlaceholder="Search for a chapter"
            filters={["All", "Family", "Friends"]}
            items={chapters}
        />
    );
}

export default ChaptersPage;