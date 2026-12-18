// ===== IMPORTS =====
import EditForm from "../../components/editForm/EditForm";
import { useParams } from "react-router-dom";

function EditPage() {

    // ===== HOOKS =====
    const { pageType, id } = useParams();

    // ===== RENDER =====
    return <EditForm pageType={pageType} id={id} />;
}

export default EditPage;
