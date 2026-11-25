import "./RegisterPage.css"
import RegisterForm from "../../components/registerForm/RegisterForm.jsx";
import LoginLogoBox from "../../components/loginLogoBox/LoginLogoBox.jsx";




function RegisterPage(props){


    return(

        <div className="login-grid">
            <div className="title-card">
                <LoginLogoBox
                    {...props}/>
            </div>
            <div className="login-form">
                <RegisterForm/>
            </div>
        </div>

    )

}


export default RegisterPage