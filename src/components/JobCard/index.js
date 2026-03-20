import {Link} from 'react-router-dom'
import {AiFillStar} from 'react-icons/ai'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import './index.css'

const JobCard = ({jobDetails}) => {
  const {
    id,
    companyLogoUrl,
    title,
    rating,
    location,
    employmentType,
    packagePerAnnum,
    jobDescription,
  } = jobDetails

  return (
    <Link to={`/jobs/${id}`} className="job-card-link">
      <li className="job-card">
        <div className="job-card-header">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div className="job-title-section">
            <h2 className="job-title">{title}</h2>
            <div className="rating-container">
              <AiFillStar className="star-icon" />
              <p className="rating">{rating}</p>
            </div>
          </div>
        </div>
        <div className="job-info">
          <div className="location-type">
            <div className="info-item">
              <MdLocationOn className="info-icon" />
              <p>{location}</p>
            </div>
            <div className="info-item">
              <BsBriefcaseFill className="info-icon" />
              <p>{employmentType}</p>
            </div>
          </div>
          <span className="package">{packagePerAnnum}</span>
        </div>
        <hr className="divider" />
        <div className="description-section">
          <h3 className="desc-heading">Description</h3>
          <p className="job-description">{jobDescription}</p>
        </div>
      </li>
    </Link>
  )
}

export default JobCard
