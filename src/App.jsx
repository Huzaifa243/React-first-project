import React from 'react'
import Card from "./Components/Card.jsx"

const App = () => {

  const jobOpenings = [
  {
    BrandLogo: "https://static.vecteezy.com/system/resources/previews/013/948/549/non_2x/google-logo-on-transparent-white-background-free-vector.jpg",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    rate: "$60/hr",
    location: "Mountain View, USA"
  },
  {
    BrandLogo: "https://www.pngall.com/wp-content/uploads/13/Amazon-Logo-PNG-Pic.png",
    companyName: "Amazon",
    datePosted: "1 week ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    rate: "$55/hr",
    location: "Seattle, USA"
  },
  {
    BrandLogo: "https://static.vecteezy.com/system/resources/thumbnails/004/201/564/small/meta-social-network-emblem-blue-stylish-letter-m-or-mobius-band-vector.jpg",
    companyName: "Meta",
    datePosted: "2 weeks ago",
    post: "Frontend Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    rate: "$48/hr",
    location: "Menlo Park, USA"
  },
  {
    BrandLogo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
    companyName: "Apple",
    datePosted: "7 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    rate: "$70/hr",
    location: "Cupertino, USA"
  },
  {
    BrandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png",
    companyName: "Microsoft",
    datePosted: "3 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    rate: "$65/hr",
    location: "Redmond, USA"
  },
  {
    BrandLogo: "https://static.vecteezy.com/system/resources/previews/017/396/804/non_2x/netflix-mobile-application-logo-free-png.png",
    companyName: "Netflix",
    datePosted: "4 days ago",
    post: "Data Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    rate: "$80/hr",
    location: "Los Gatos, USA"
  },
  {
    BrandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyofJBSm6dTe6O3ThGfnriU01tW2dVbfTG8Q&s",
    companyName: "Tesla",
    datePosted: "10 days ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    rate: "$75/hr",
    location: "Austin, USA"
  },
  {
    BrandLogo: "https://substackcdn.com/image/fetch/$s_!1XDp!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb162f2d8-7878-4f8c-9b3f-6184293024dc_1000x1000.jpeg",
    companyName: "IBM",
    datePosted: "2 weeks ago",
    post: "System Engineer",
    tag1: "Part Time",
    tag2: "Mid Level",
    rate: "$45/hr",
    location: "New York, USA"
  },
  {
    BrandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnOVjTWaheo4E99cgYZ6y14tpsgHlm0VN8Hw&s",
    companyName: "Oracle",
    datePosted: "6 days ago",
    post: "Database Administrator",
    tag1: "Full Time",
    tag2: "Senior Level",
    rate: "$68/hr",
    location: "California, USA"
  },
  {
    BrandLogo: "https://cdn.worldvectorlogo.com/logos/nvidia-7.svg",
    companyName: "NVIDIA",
    datePosted: "3 weeks ago",
    post: "AI Research Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    rate: "$90/hr",
    location: "Santa Clara, USA"
  }
];

  
  return (
    <div className='parent'>
      {jobOpenings.map(function(elem) {
        return <Card company={elem.companyName} dateposted={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} rate={elem.rate} location={elem.location} BrandLogo={elem.BrandLogo}/>
      })}
    </div>
  )
}

export default App
