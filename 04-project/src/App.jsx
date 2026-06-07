import React from "react";
import Card from "./component/Card";
const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag: "Full Time",
    tag2: "Junior",
    pay: "$120,000",
    location: "Mumbai",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    companyName: "Amazon",
    datePosted: "5 days ago",
    post: "Software Development Engineer",
    tag: "Full Time",
    tag2: "Junior",
    pay: "$135,000",
    location: "Bangalore",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo.svg",
    companyName: "Meta",
    datePosted: "1 day ago",
    post: "React Developer",
    tag: "Full Time",
    tag2: "Senior",
    pay: "$180,000",
    location: "Hyderabad",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    companyName: "Apple",
    datePosted: "3 days ago",
    post: "iOS Engineer",
    tag: "Full Time",
    tag2: "Senior",
    pay: "$190,000",
    location: "Pune",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    companyName: "Netflix",
    datePosted: "7 days ago",
    post: "Backend Engineer",
    tag: "Full Time",
    tag2: "Senior",
    pay: "$220,000",
    location: "Remote",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Cloud Engineer",
    tag: "Full Time",
    tag2: "Junior",
    pay: "$140,000",
    location: "Noida",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a4/NVIDIA_logo.svg",
    companyName: "NVIDIA",
    datePosted: "6 days ago",
    post: "AI/ML Engineer",
    tag: "Full Time",
    tag2: "Senior",
    pay: "$210,000",
    location: "Bangalore",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Adobe_Corporate_logo.svg",
    companyName: "Adobe",
    datePosted: "1 day ago",
    post: "UI Engineer",
    tag: "Part Time",
    tag2: "Junior",
    pay: "$95,000",
    location: "Mumbai",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png",
    companyName: "Uber",
    datePosted: "8 days ago",
    post: "Full Stack Developer",
    tag: "Full Time",
    tag2: "Mid Level",
    pay: "$160,000",
    location: "Hyderabad",
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg",
    companyName: "Salesforce",
    datePosted: "2 days ago",
    post: "Software Engineer",
    tag: "Full Time",
    tag2: "Junior",
    pay: "$130,000",
    location: "Bangalore",
  },
];

const App = () => {
  return (
  <div className="parent">
  {jobOpenings.map((elem) => (
    <Card key={elem.companyName} job={elem} />
  ))}
</div>
  );
};

export default App;