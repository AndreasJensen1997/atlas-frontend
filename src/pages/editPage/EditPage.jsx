import EditForm from "../../components/editForm/EditForm";
import { useParams } from "react-router-dom";

function EditPage() {


   const { pageType, id } = useParams();

    return (
        <EditForm
            pageType={pageType}
            id={id} />
    );
}

export default EditPage
    ;