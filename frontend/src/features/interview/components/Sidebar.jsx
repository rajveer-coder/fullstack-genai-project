import React from 'react'

const Sidebar = ({ sections = [] }) => {
  return (
    <aside className="interview-sidebar">
      {sections.map((section, index) => (
        <div key={index} className="sidebar-section">
          <h3 className="sidebar-title">{section.title}</h3>
          {section.items && section.items.length > 0 ? (
            <ul className="sidebar-list">
              {section.items.map((item, idx) => (
                <li key={idx} className="sidebar-item">
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="sidebar-empty">No items yet</p>
          )}
        </div>
      ))}
    </aside>
  )
}

export default Sidebar
