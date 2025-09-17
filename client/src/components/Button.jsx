import React from 'react'
function Button({name, icon, onClick}) {
  return (
    <button className={`py-2 px-2 rounded w-38 flex items-center justify-center border border-primaryColor text-fontColor font-headingFont group hover:cursor-pointer transition`} onClick={onClick}>
      {name}
      {icon && <span className="btn-icon">{icon}</span>}
    </button>
  )
}

export default Button