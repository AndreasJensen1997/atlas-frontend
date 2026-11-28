import "./DashboardInfoBox.css"
import { Link } from "react-router-dom"


function DashboardInfoBox({icon,title,description,size,button,path}) {

    return (

        <div className={`dashboard-info-box dashboard-info-box--${size}`}>
            <div className="dashboard-info-box__icon">
                <div className="svg">
                {icon}
                </div>
                <div className="dashboard-info-box__title">{title}</div>
            </div>

            <div className="dashboard-info-box__content">
                <p  className="dashboard-info-box__description">
                    {description}
                </p>
                <Link to={`/${path}`} className="dashboard-info-box__button">{button}</Link>

            </div>
        </div>

    )
}

export default DashboardInfoBox