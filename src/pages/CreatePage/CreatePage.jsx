// ===== IMPORTS =====
import CreateForm from "../../components/createForm/CreateForm";
import { useParams } from "react-router-dom";

function CreatePage() {

    // ===== HOOKS =====
    const { pageType } = useParams();

    // ===== RENDER =====
    return <CreateForm pageType={pageType} />;
}

export default CreatePage;
