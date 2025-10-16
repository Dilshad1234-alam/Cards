import React from 'react'
import Cards from './components/Cards'

const App = () => {

  const jobOpenings = [
    {
      "brandLogo": "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      "companyName": "Microsoft",
      "datePosted": "5 days ago",
      "post": "Frontend Engineer",
      "tag1": "Full Time",
      "tag2": "Junior Level",
      "pay": "$45/hr",
      "location": "Bangalore, India"
    },
    {
      "brandLogo": "https://i.pinimg.com/736x/60/6b/c0/606bc0717982547e555a514b479365a0.jpg",
      "companyName": "Apple",
      "datePosted": "2 weeks ago",
      "post": "iOS Developer",
      "tag1": "Full Time",
      "tag2": "Senior Level",
      "pay": "$80/hr",
      "location": "Hyderabad, India"
    },
    {
      "brandLogo": "https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg",
      "companyName": "Amazon",
      "datePosted": "10 days ago",
      "post": "Data Analyst",
      "tag1": "Part Time",
      "tag2": "Junior Level",
      "pay": "$35/hr",
      "location": "Mumbai, India"
    },
    {
      "brandLogo": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/768px-Google_%22G%22_logo.svg.png",
      "companyName": "Google",
      "datePosted": "3 days ago",
      "post": "Machine Learning Engineer",
      "tag1": "Full Time",
      "tag2": "Senior Level",
      "pay": "$95/hr",
      "location": "Gurgaon, India"
    },
    {
      "brandLogo": "https://thumbs.dreamstime.com/b/meta-logo-icon-american-multinational-company-parent-organization-facebook-instagram-whatsapp-others-vector-233392134.jpg",
      "companyName": "Meta (Facebook)",
      "datePosted": "1 week ago",
      "post": "Backend Engineer",
      "tag1": "Full Time",
      "tag2": "Mid Level",
      "pay": "$70/hr",
      "location": "Dublin, Ireland"
    },
    {
      "brandLogo": "https://pngimg.com/d/tesla_logo_PNG12.png",
      "companyName": "Tesla",
      "datePosted": "10 weeks ago",
      "post": "DevOps Engineer",
      "tag1": "Full Time",
      "tag2": "Senior Level",
      "pay": "$85/hr",
      "location": "Austin, USA"
    },
    {
      "brandLogo": "https://static.vecteezy.com/system/resources/previews/017/396/804/non_2x/netflix-mobile-application-logo-free-png.png",
      "companyName": "Netflix",
      "datePosted": "6 days ago",
      "post": "UI/UX Designer",
      "tag1": "Part Time",
      "tag2": "Mid Level",
      "pay": "$60/hr",
      "location": "Los Gatos, USA"
    },
    {
      "brandLogo": "https://static.vecteezy.com/system/resources/previews/066/118/541/non_2x/adobe-acrobat-icon-app-logo-editable-transparent-background-premium-social-media-design-for-digital-download-free-png.png",
      "companyName": "Abode",
      "datePosted": "2 weeks ago",
      "post": "Full Stack Developer",
      "tag1": "Full Time",
      "tag2": "Senior Level",
      "pay": "$90/hr",
      "location": "Noida, India"
    },
    {
      "brandLogo": "https://www.ibm.com/brand/experience-guides/developer/8f4e3cc2b5d52354a6d43c8edba1e3c9/02_8-bar-reverse.svg",
      "companyName": "IBM",
      "datePosted": "4 days ago",
      "post": "Cloud Architect",
      "tag1": "Full Time",
      "tag2": "Senior Level",
      "pay": "$100/hr",
      "location": "Toronto, Canada"
    },
    {
      "brandLogo": "https://www.full-orbit.com/hs-fs/hubfs/dlf.pt-oracle-database-png-1491116.png?width=1200&height=776&name=dlf.pt-oracle-database-png-1491116.png",
      "companyName": "Oracle",
      "datePosted": "3 weeks ago",
      "post": "Database Administrator",
      "tag1": "Full Time",
      "tag2": "Mid Level",
      "pay": "$75/hr",
      "location": "Pune, India"
    }
];

  return (
    <div className='parent'>
      {jobOpenings.map(function(elem,idx) {
        return <div key={idx}> 
          <Cards company={elem.companyName} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} brandLogo={elem.brandLogo} location={elem.location} />
        </div>  
      })}
    </div>
  )
}

export default App

