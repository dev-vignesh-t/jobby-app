import './index.css'

const FiltersGroup = props => {
  const {
    employmentTypesList,
    salaryRangesList,
    locationsList,
    onChangeEmploymentType,
    onChangeSalaryRange,
    activeSalaryRangeId,
    onChangeLocation,
  } = props

  return (
    <div className="filters-container">
      <div className="filter-section">
        <h3 className="filter-heading">Type of Employment</h3>
        <ul className="filter-list">
          {employmentTypesList.map(each => (
            <li key={each.employmentTypeId} className="filter-item">
              <input
                type="checkbox"
                id={each.employmentTypeId}
                className="filter-checkbox"
                onChange={() => onChangeEmploymentType(each.employmentTypeId)}
              />
              <label htmlFor={each.employmentTypeId} className="filter-label">
                {each.label}
              </label>
            </li>
          ))}
        </ul>
      </div>
      <hr className="filter-divider" />
      <div className="filter-section">
        <h3 className="filter-heading">Salary Range</h3>
        <ul className="filter-list">
          {salaryRangesList.map(each => (
            <li key={each.salaryRangeId} className="filter-item">
              <input
                type="radio"
                id={each.salaryRangeId}
                name="salary"
                className="filter-radio"
                onChange={() => onChangeSalaryRange(each.salaryRangeId)}
                checked={activeSalaryRangeId === each.salaryRangeId}
              />
              <label htmlFor={each.salaryRangeId} className="filter-label">
                {each.label}
              </label>
            </li>
          ))}
        </ul>
      </div>
      <hr className="filter-divider" />
      <div className="filter-section">
        <h3 className="filter-heading">Location</h3>
        <ul className="filter-list">
          {locationsList.map(each => (
            <li key={each.locationId} className="filter-item">
              <input
                type="checkbox"
                id={each.locationId}
                className="filter-checkbox"
                onChange={() => onChangeLocation(each.locationId)}
              />
              <label htmlFor={each.locationId} className="filter-label">
                {each.label}
              </label>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default FiltersGroup
