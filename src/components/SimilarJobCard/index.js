import {AiFillStar} from 'react-icons/ai'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import './index.css'

const SimilarJobCard = ({jobDetails}) => {
  const {
    companyLogoUrl,
    title,
    rating,
    location,
    employmentType,
    jobDescription,
  } = jobDetails

  return (
    <li className="similar-job-card">
      <div className="similar-job-header">
        <img
          src={companyLogoUrl}
          alt="similar job company logo"
          className="similar-company-logo"
        />
        <div>
          <h3 className="similar-job-title">{title}</h3>
          <div className="similar-rating">
            <AiFillStar className="star-icon" />
            <p>{rating}</p>
          </div>
        </div>
      </div>
      <div className="similar-desc-section">
        <h4 className="similar-desc-heading">Description</h4>
        <p className="similar-job-desc">{jobDescription}</p>
      </div>
      <div className="similar-job-info">
        <div className="info-item">
          <MdLocationOn className="info-icon" />
          <p>{location}</p>
        </div>
        <div className="info-item">
          <BsBriefcaseFill className="info-icon" />
          <p>{employmentType}</p>
        </div>
      </div>
    </li>
  )
}

export default SimilarJobCard
