// ===== IMPORTS =====
import formConfigs from "../../utils/formConfigs";
import { Navigate, useParams } from "react-router-dom";
import DetailLayout from "../../components/DetailLayout/DetailLayout";
import { apiFetch } from "../../api/Client";
import { useFetch } from "../../hooks/useFetch";
import DetailBox from "../../components/DetailBox/DetailBox";
import { formatDate } from "../../utils/dates";
import { imageSrc } from "../../api/Client.js";
import MentionText from "../../components/MentionText/MentionText";
import MentionedIn from "../../components/MentionedIn/MentionedIn.jsx";

function DetailPage() {

    // ===== HOOKS =====
    const { pageType, id } = useParams();

    // ===== DERIVED VALUES =====
    const config = formConfigs[pageType];

    // ===== DATA =====
    const { data: item, loading, error } = useFetch(
        () => (config ? apiFetch(`${config.apiPath}/${id}`) : Promise.resolve(null)),
        null,
        [config?.apiPath, id]
    );

    const { data: mentions } = useFetch(
        () => (config ? apiFetch(`/mentions/owner/${pageType}/${id}`) : Promise.resolve([])),
        [],
        [config?.apiPath, id]
    );

    // ===== RENDER =====
    if (!config) return <Navigate to="/home" replace />;
    if (loading) return <p>Loading…</p>;
    if (error) return <p role="alert">{error}</p>;

    const title = item.title ?? item.name; // a person has a name, the others a title

    return (
        <DetailLayout
            title={title}
            subtitle={item.subtitle}
            pageType={pageType}
            id={id}
            aside={
                <DetailBox
                    name={title}
                    image={imageSrc(item.imageUrl)}
                    rows={[
                        { label: "START DATE", value: item.startDate ? formatDate(item.startDate) : null },
                        { label: "END DATE", value: item.endDate ? formatDate(item.endDate) : null },
                        { label: "RELATION", value: item.relation ? (item.relation) : null },
                    ]}
                >
                    <MentionedIn pageType={pageType} id={id} />
                </DetailBox>
            }
        >
            <MentionText content={item.content} mentions={mentions ?? []} />
        </DetailLayout>
    );
}

export default DetailPage;
