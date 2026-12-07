import "./ProfileBox.css"

// En boks på profilsiden.
//   title, description, icon   overskrift, forklaring og ikon øverst
//   size                       "hero" (hel række) eller "regular" (halv række)
//   children                   boksens indhold under delelinjen (formularer, knapper …)
function ProfileBox({title, description, icon, size = "regular", children}) {

    return (

        <div className={`profile-box-container profile-box-container-${size}`}>

            <div className="profile-header-container">
                <div className="profile-box-header">
                    <div className="profile-svg">{icon}</div>
                    <h2 className="profile-box-title">{title}</h2>
                </div>
            
            </div>


            <p className="profile-box-description">{description}</p>

            <div className="profile-divider">
                <span className="profile-divider-line"/>
            </div>

            {children && <div className="profile-box-content">{children}</div>}

        </div>
    )
}

export default ProfileBox