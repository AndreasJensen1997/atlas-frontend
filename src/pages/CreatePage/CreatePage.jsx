import CreateForm from "../../components/createForm/CreateForm";
import { useParams } from "react-router-dom";

function CreatePage() {
    const { pageType } = useParams();

  return <CreateForm pageType={pageType} />;
}

export default CreatePage;
