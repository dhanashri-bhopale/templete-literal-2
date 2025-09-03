const cl = console.log;

//1
const book = {
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Fiction",
    year: 1988,
    pages: 197,
    publisher: "HarperCollins",
    language: "English",
    isbn: "978-0061122415",
    price: 15,
    rating: 4.7
  };

//   The Alchemist by Paulo Coelho is a Fiction book published in 1988.  
// It has 197 pages and is available in English.  
// Published by HarperCollins, the book's ISBN is 978-0061122415.  
// It is priced at $15 and holds a rating of 4.7 stars.

let result1 = `${book.title} by ${book.author} is a ${book.genre} book published in ${book.year}. <br>
It has ${book.pages} and is available in ${book.language}. <br>
Published by ${book.publisher}, the book's ISBN is ${book.ISBN}. <br>
It is priced at $${book.price} and holds a rating of ${book.rating} stars.`;

let info1 = document.getElementById("info1");
info1.innerHTML = result1;

//2
const flight = {
    airline: "Emirates",
    flightNumber: "EK502",
    departure: "Dubai",
    destination: "Mumbai",
    duration: 3.5,
    gate: "B12",
    terminal: "3",
    seatClass: "Business",
    boardingTime: "14:30",
    price: 800
  };
  
let result2 =`Flight ${flight.Number} by ${flight.airlines} departs from ${flight.departure} to ${flight.destination}. <br>
  The flight duration is ${flight.duration} hours. Bording is at ${flight.boardingTime} from gate ${flight.gate}, terminal ${flight.terminal}. <br>
  Class: ${flight.seatClass}. Ticket Price: $${flight.price}.`
  
let info2 = document.getElementById("info2");
info2.innerHTML = result2;
  

//3
const laptop = {
    brand: "Dell",
    model: "XPS 15",
    processor: "Intel i9",
    ram: "32GB",
    storage: "1TB SSD",
    gpu: "NVIDIA RTX 4070",
    display: "15.6-inch 4K",
    weight: 2.1,
    batteryLife: 12,
    price: 2300
};
  
let result3 = `${laptop.brand} ${laptop.model} features a ${laptop.processor} processor, ${laptop.ram} of RAM, and ${laptop.storage} storage. <br>
It includes a ${laptop.gpu} GPU with a ${laptop.display} display. <br>
Weighing ${laptop.weight} kg, it has a battery life of ${laptop.batteryLife} hours. Priced at $${laptop.price}.`;

let info3 = document.getElementById("info3");
info3.innerHTML = result3;

//4
const restaurant ={
	name:"The Itallian Kitchen",
	cuisine:"Italian",
	location:"New York City",
	rating:4.6,
	capacity:80,
	priceRange:"$$$",
	openTime:"11:00 AM",
	closeTime:"11:00 PM",
	reservations:true,
	vegetarianOptions:true,
	
};

let result4=`${restaurant.name} offers authentic ${restaurant.cuisine} cuisine in ${restaurant.location} <br>
With arating of ${restaurant.rating} stars, it can accommodate up to ${restaurant.capacity} guest. <br>
Price range: ${restaurant.priceRange}. Open from ${restaurant.openTime} to ${restaurant.closeTime}. <br>
Reservations: Available. vegetarion options: Yes.`

let info4=document.getElementById("info4");
info4.innerHTML=result4;

//5
const player = {
    name: "Lionel Messi",
    age: 36,
    team: "Inter Miami",
    position: "Forward",
    nationality: "Argentina",
    goals: 812,
    assists: 350,
    appearances: 1020,
    height: "1.70m",
    awards: 7
};
  
let result5= `${player.name}, aged ${player.age}, playes for ${player.team} as a ${player.position}. He has scored ${player.goals} goals and made ${player.assists} assists in ${player.appearances} appearances. <br>
Height: ${player.height}. Awards won: ${player.awards} Ballon d'Or titles.`;

let info5=document.getElementById("info5");
info5.innerHTML=result5;

//6
const event = {
    name: "Tech Innovators Conference",
    date: "September 14, 2024",
    location1: "Silicon Valley",
    speakers: 15,
    attendees: 2000,
    durationDays: 3,
    host: "Google",
    sponsor: "Microsoft",
    ticketPrice: 500,
    registrationOpen: true
};
  
let result6=`${event.name} will be held on ${event.date} at ${event.location1}. <br>
Hosted by ${event.host} and sponsored by ${event.sponsor}, it features ${event.speakers} speakers and ${event.attendees} attendees. <br>
The conference lasts ${event.durationDays} days. Ticket price: $${event.ticketPrice}. Registration: Open.`;

let info6 = document.getElementById("info6");
info6.innerHTML=result6;

//7
const car = {
    brand: "Tesla",
    model: "Model S",
    year: 2023,
    range: "405 miles",
    acceleration: "0-60 mph in 1.99s",
    topSpeed: "200 mph",
    seats: 5,
    battery: "100 kWh",
    price: 95000,
    autopilot: true
};

let result7 = `${car.brand} ${car.model} (${car.year}) has a range of ${car.range} with a top speed of ${car.topSpeed}. <br>
It accelerates from ${car.acceleration}, seats ${car.seats} people, and seats $${car.price}. Autopilot: Yes.`;

let info7 = document.getElementById("info7");
info7.innerHTML=result7;

//8
const hotel = {
    name: "Grand Hyatt",
    location1: "Los Angeles",
    stars: 5,
    roomType: "Suite",
    capacity: 4,
    pricePerNight: 450,
    amenities: "Pool, Spa, Gym",
    checkIn: "3:00 PM",
    checkOut: "12:00 PM",
    petsAllowed: true
};

let result8 = `Welcome to ${hotel.name} in ${hotel.location1}. This ${hotel.stars}-star hotel offers ${hotel.roomType} rooms. <br>
Capacity: ${hotel.capacity}guests. Amenities include ${hotel.amenities}.<br>
Price per night: $${hotel.pricePerNight}. Check-in at ${hotel.checkIn}, Check-out at ${hotel.checkOut}. Pets allowed: Yes.`;

let info8=document.getElementById("info8");
info8.innerHTML=result8;

//9
const phone = {
    brand: "Apple",
    model: "iPhone 15 Pro",
    storage: "512GB",
    color: "Space Black",
    camera: "48MP",
    battery: "4200mAh",
    display: "6.1-inch OLED",
    processor: "A17 Pro",
    price: 1299,
    weight: "206g"
};

let result9=`${phone.brand} ${phone.model} comes with ${phone.storage} of storage and a ${phone.display} display. <br>
It features a ${phone.camera} camera and is powered by the ${phone.processor}. <br>
The battery capacity is ${phone.battery}, and it weights ${phone.weight}. Priced at $${phone.price}.`;

let info9=document.getElementById("info9");
info9.innerHTML=result9;

//10
const movie = {
    title: "Inception",
    director: "Christopher Nolan",
    genre: "Sci-Fi",
    releaseYear: 2010,
    duration: "2h 28m",
    rating: 8.8,
    boxOffice: "$829 million",
    language: "English",
    awards: 4,
    leadActor: "Leonardo DiCaprio"
}

let result10= `${movie.title} directed by ${movie.director} is a ${movie.genre} film released in ${movie.releaseYear}. <br>
Starring ${movie.leadActor}, it has a runtime of ${movie.duration} and holds a rating of ${movie.rating}. <br>
It grossed ${movie.boxOffice} and won ${movie.awards}`;

let info10 = document.getElementById("info10");
info10.innerHTML=result10;

//11
const employee = {
    name: "Amit Sharma",
    age: 29,
    position: "Software Engineer",
    company: "Google",
    experience: "5 years",
    salary: 150000,
    location1: "Bangalore",
    skills: "Angular, Node.js, Python",
    projects: 12,
    performanceRating: "Excellent"
};

let result11 =`${employee.name}, ${employee.age}, works as a ${employee.position} at ${employee.company}.<br>
He has ${employee.experience} of experience, worked on ${employee.projects} projects, and earns $${employee.salary} annually. <br>
Key skills: ${employee.skills}. Performance rating: ${employee.performanceRating}.`;

let info11=document.getElementById("info11");
info11.innerHTML=result11;

//12
const property = {
    title: "Luxury Villa",
    location1: {
      city: "Miami",
      state: "Florida",
      zip: "33101"
    },
    specs: {
      bedrooms: 5,
      bathrooms: 4,
      area: "4500 sq ft",
      yearBuilt: 2018
    },
    price: 2500000,
    features: ["Ocean View", " Private Pool", " Smart Home"],
    agent: {
      name: "Michael Brown",
      contact: "305-555-1234"
    }
};

let result12 = `${property.title} located in ${property.location1.city}, ${property.location1.state} (${property.location1.zip}) <br>
offers ${property.specs.bedrooms} bedrooms and ${property.specs.bathrooms} bathrooms across ${property.specs.area} <br>
Built in ${property.specs.yearBuilt}, this property is priced at $${property.price}. <br>
Key features include: ${property.features}. For inquiries, contact ${property.agent.name} at ${property.agent.contact}.`;

let info12 = document.getElementById("info12");
info12.innerHTML=result12;

//13
const product1 = {
    name: "4K Smart TV",
    brand: "Samsung",
    specs: {
      screenSize: "65 inches",
      resolution: "3840x2160",
      refreshRate: "120Hz",
      HDR: true
    },
    price: 1200,
    inStock: true,
    reviews: [
      { user: "John Doe", rating: 5, comment: "Fantastic display quality!" },
      { user: "Jane Smith", rating: 4, comment: "Great but expensive." }
    ]
};

let result13 = `${product1.brand} ${product1.name} with a ${product1.specs.screensize} ${product1.specs.resolution} display <br>
and ${product1.specs.refreshRate} refresh rate is priced at $${product1.price}. <br>
HDR support: Yes.<br>
In stock: Available. <br>
`

let info13 = document.getElementById("info13");
info13.innerHTML=result13;

//14
const travelPackage = {
    destination: "Tokyo, Japan",
    duration: "7 days",
    price: 1800,
    itinerary: {
      day1: "Arrival and city tour",
      day2: "Visit Mount Fuji",
      day3: "Disneyland Tokyo",
      day4: "Shopping and cultural sites",
      day5: "Day at leisure",
      day6: "Hot springs trip",
      day7: "Return flight"
    },
    hotel: {
      name: "Tokyo Hilton",
      rating: 5,
      amenities: ["Spa", "Wi-Fi", "Gym"]
    }
};

let itinerary = {
      day1: "Arrival and city tour",
      day2: "Visit Mount Fuji",
      day3: "Disneyland Tokyo",
      day4: "Shopping and cultural sites",
      day5: "Day at leisure",
      day6: "Hot springs trip",
      day7: "Return flight",
}
cl(itinerary);	
let result14 = `Travel Package to ${travelPackage.destination} for ${travelPackage.duration}, priced at $${travelPackage.price}. <br>
Accommodation at ${travelPackage.hotel.name} (${travelPackage.hotel.rating}-star hotel) with amenities like ${travelPackage.hotel.amenities}. <br>
Itinerary Highlights: <br>
- Day 1: ${itinerary.day1} <br>
- Day 2: ${itinerary.day2} <br>
- Day 3: ${itinerary.day3} <br>
- Day 4: ${itinerary.day4} <br>`;

let info14 = document.getElementById("info14");
info14.innerHTML=result14;

//15
const course1 = {
    title: "Full-Stack Development Bootcamp",
    provider: "Coursera",
    instructor: {
      name: "Ravikiran Niturkar",
      experience: "10 years",
      specialization: "Web Development"
    },
    details: {
      duration: "9 months",
      modules: 15,
      handsOnProjects: 5
    },
    certification: true,
    price: "700$"
  };

let result15 = `${course1.title} by ${course1.provider}, taught by ${course1.instructor.name} <br>
(${course1.instructor.specialization} with ${course1.instructor.experience} of experience). <br>
This ${course1.details.duration} course includes ${course1.details.modules} modules and ${course1.details.handsOnProjects} hands-on projects. <br>
Certification: Yes. Price: ${course1.price}`;

let info15 = document.getElementById("info15");
info15.innerHTML=result15;

//16
const event1 = {
    guestName: "Priyanka Joshi",
    eventName: "TechConnect 2025",
    eventDate: "15th May 2025",
    time: "10:00 AM to 4:00 PM",
    venue: "Nehru Auditorium, Mumbai",
    host: "XYZ Tech Foundation",
    contact: "+91-9876543210",
    email: "events@xyztech.org"
};

let result16 = `Dear ${event1.guestName}, <br>
You are cordially invited to attend **${event1.eventName}** hosted by ${event1.host}. <br>
Date: ${event1.eventDate} <br>
Time: ${event1.venue} <br>
For more information, contact us at ${event1.contact} or ${event1.email} <br>
We look for to your presence!`;

let info16 = document.getElementById("info16");
info16.innerHTML=result16;

//17
const course = {
    studentName: "Ramesh Patel",
    courseTitle: "Full Stack Web Development",
    platform: "CodeCamp Online",
    enrollmentDate: "12th April 2025",
    duration: "6 months",
    fee: "₹30,000",
    mentor: "Neha Rathi",
    supportEmail: "support@codecamp.in"
};

let result17 = `Hi ${course.studentName}, <br>
Welcome to ${course.courseTitle} at ${course.platform}! <br>
You enrolled on ${course.enrollmentDate}, and the course will run for ${course.duration}. <br>
<br>
Your assigned mentor is ${course.mentor}. <br>
Total Fee Paid: ${course.fee} <br>
<br>
For support, feel free to contact us at ${course.supportEmail}. <br>
<br>
Happy Learning!`

let info17 = document.getElementById("info17");
info17.innerHTML=result17;

//18
const shipment = {
    customerName: "Nikita Arora",
    orderId: "OD1234567890",
    productName: "Samsung Galaxy M14",
    shippedDate: "10 April 2025",
    expectedDelivery: "14 April 2025",
    courier: "BlueDart",
    trackingLink: "https://bluedart.com/track/OD1234567890"
};

let result18 = `Hello ${shipment.customerName},
Your order ${shipment.productName} (Order ID: ${shipment.orderId}) has been shipped on ${shipment.shippedDate} via ${shipment.courier}. <br>
<br>
Track your order here: ${shipment.trackingLink} <br>
Expected Delivery: ${shipment.expectedDelivery} <br>
<br>
Thank you for shopping with us!`

let info18 = document.getElementById("info18");
info18.innerHTML=result18;

//19
const appointment = {
    name: "Dr. Komal Sharma",
    patient: "Anil Mishra",
    date: "16th April 2025",
    time: "3:00 PM",
    clinic: "Healthy Life Clinic",
    address: "Plot 22, Andheri East, Mumbai",
    contact: "+91-9870001112"
  };

let result19 = `Hello ${appointment.patient}, <br>
<br>
This is a gentle reminder of your appointment with ${appointment.name} at ${appointment.clinic}. <br>
<br>
Date: ${appointment.date} <br>
Time: ${appointment.time} <br>
Address: ${appointment.address} <br>
Contact: ${appointment.contact} <br>
<br>
Please reach 10 minutes early. Wishing you good health!`

let info19 = document.getElementById("info19");
info19.innerHTML=result19;

//20
const freelancer1 = {
    name: "Akash Singh",
    client: "Devika Creations",
    projectTitle: "E-commerce Website Revamp",
    technologies: ["React", " Node.js", " MongoDB"],
    startDate: "1st March 2025",
    endDate: "5th April 2025",
    totalPayment: "₹45,000",
    mode: "Bank Transfer"
};

let result20 = `Freelance Project Summary <br>
<br>
Freelancer: ${freelancer1.name} <br>
Client: ${freelancer1.client} <br>
Project: ${freelancer1.projectTitle} <br>
Technologies Used: ${freelancer1.technologies} <br>
Timeline: ${freelancer1.startDate} - ${freelancer1.endDate} <br>
Total Payment: ${freelancer1.totalPayment} (via ${freelancer1.mode}) <br>
<br>
Thank you for your contribution!`;

let info20 = document.getElementById("info20");
info20.innerHTML=result20;

//21
const personalInfo = {
    name: "Rahul Patil",
    email: "rahul.patil@example.com",
    phone: "+91-9876543210",
    address: "Pune, Maharashtra, India",
    linkedIn: "linkedin.com/in/rahulpatil",
    github: "github.com/rahul-dev",
    portfolio: "rahulpatil.dev",
};

const education = {
    degree: "B.Tech in Computer Science",
    university: "VJTI Mumbai",
    year: "2020",
    cgpa: "8.7/10",
};

const skills = ["JavaScript", " Angular", " Node.js", " MongoDB", " HTML", " CSS", " Docker", " Git"];

const experience = {
    company: "TechVerse Pvt Ltd",
    position: "Frontend Developer",
    duration: "July 2021 - Present",
    achievements: [
        "Optimized page load speed by 40%",
        "Led a team of 3 developers",
        "Integrated 3rd party APIs for real-time data"
    ],
};

const certifications = ["AWS Certified Developer", "Google UX Design", "Scrum Master"];

const languages = ["English", "Hindi", "Marathi"];

let getval = experience.achievements;
cl(getval);

let result21 = `${personalInfo.name} <br>
	Email: ${personalInfo.email} | Phone: ${personalInfo.phone} <br>
	Address: ${personalInfo.address} <br>
	LinkedIn: ${personalInfo.linkedIn} | Github: ${personalInfo.github} | ${personalInfo.portfolio} <br>
	<br>
	Education <br>
	- ${education.degree} from ${education.university} (${education.year}), CGPA: ${education.cgpa} <br>
	<br>
	Technical Skills: ${skills} <br>
	<br>
	Experience: <br>
	- ${experience.position} at ${experience.company} (${experience.duration})<br>
	${getval[0]} <br> ${getval[1]} <br> ${getval[2]} <br>
	Certification: ${certifications[0]}, ${certifications[1]}, ${certifications[2]} <br>
	Languages Known: ${languages[0]}, ${languages[1]}, ${languages[2]}`;

let info21 = document.getElementById("info21");
info21.innerHTML=result21;

//22
const client = {
    name: "Bhavesh Mehta",
    address: "Mumbai, India",
    email: "bhavesh@example.com",
};

const invoiceDetails = {
    invoiceNumber: "INV-2025-0042",
    date: "April 10, 2025",
    dueDate: "April 20, 2025",
};

const items = [
    { description: "Web Design", quantity: 1, unitPrice: 15000 },
    { description: "Hosting (1 year)", quantity: 1, unitPrice: 3000 },
    { description: "Maintenance", quantity: 6, unitPrice: 1000 }
];

const taxRate = 0.18;

let result22 = `Invoice: ${invoiceDetails.invoiceNumber} <br>
Date: ${invoiceDetails.date} | ${invoiceDetails.dueDate} <br>
<br>
Bill To: <br>
${client.name} <br>
${client.address} <br>
${client.email} <br>
<br>
`;

let info22 = document.getElementById("info22");
info22.innerHTML=result22;

//23
const traveler = {
    name: "Siddhi Rao",
    age: 28,
    nationality: "Indian",
    passport: "M1234567",
    contact: "+91-9988776655",
};

const destination = {
    country: "Japan",
    cities: ["Tokyo", "Kyoto", "Osaka"],
    duration: "10 days",
    startDate: "May 5, 2025",
    endDate: "May 14, 2025",
};

const inclusions = ["Hotel stay", "Daily breakfast", "City tours", "Bullet train travel", "Visa assistance"];
const exclusions = ["Lunch", "Dinner", "Personal expenses", "Travel insurance"];

let result23 = `Traveler: ${traveler.name} (Age: ${traveler.age}, ${traveler.nationality})<br>
Passport No: ${traveler.passport} | Contact: ${traveler.contact}<br>
<br>
Your ${destination.country} trip is confirmed! You will be visiting ${destination.cities[0]}, ${destination.cities[1]}and ${destination.cities[2]} over a span of ${destination.duration} (${destination.startDate} - ${destination.endDate}). <br>
<br>
Included in your package: <br>
-${inclusions[0]}<br>
-${inclusions[1]}<br>
-${inclusions[2]}<br>
-${inclusions[3]}<br>
-${inclusions[4]}<br>
<br>
Not Included: <br>
-${exclusions[0]}<br>
-${exclusions[1]}<br>
-${exclusions[2]}<br>
-${exclusions[3]}<br>`

let info23 = document.getElementById("info23");
info23.innerHTML=result23;

//24
const employee1 = {
    name: "Ritika Jha",
    position: "Backend Engineer",
    department: "Engineering",
    joiningDate: "April 22, 2025",
    empID: "EMP2459",
    location: "Bangalore",
    email: "ritika.jha@techsys.com"
};

const laptop1 = {
    model: "Dell XPS 13",
    serial: "XPS-84592",
    issuedDate: "April 20, 2025",
};

const benefits = {
    leaves: 20,
    insurance: "₹5 Lakh Health Insurance",
    pf: "12% of basic salary",
    bonus: "Performance-based"
};

let result24 = `Welcome ${employee1.name} (${employee1.empID})<br>
<br>
You are joining TechSys as a ${employee1.position} in the ${employee1.department} department starting ${employee1.joiningDate} at our ${employee1.location} office. <br>
<br>
Employee Benefits: <br>
-${benefits.leaves} Annual leaves <br>
-${benefits.insurance} <br>
-${benefits.pf} <br>
-${benefits.bonus} bonuses <br>
<br>
Your official email: ${employee1.email} <br>
 We're excited to have you onboard!`

let info24 = document.getElementById("info24");
info24.innerHTML=result24;

//25
const product = {
    name: "SmartWatch Ultra X",
    brand: "WearX",
    launchDate: "June 1, 2025",
    price: "₹12,999",
    features: [
        "AMOLED Display",
        "SpO2 & Heart Rate Monitor",
        "Bluetooth Calling",
        "100+ Sports Modes",
        "5-Day Battery Life"
    ],
    colors: ["Midnight Black", "Forest Green", "Ocean Blue"],
    warranty: "1 Year"
};

let result25 = `Introducing the new ${product.brand} ${product.name} <br>
<br>
Launching on: ${product.launchDate} | Price: ${product.price} <br>
Warranty: ${product.warranty} <br>
<br>
Top Features: <br>
-${product.features[0]} <br>
-${product.features[1]} <br>
-${product.features[2]} <br>
-${product.features[3]} <br>
-${product.features[4]} <br>
<br>
Available Colors: ${product.colors[0]},  ${product.colors[1]} ${product.colors[2]}<br>

Stay connected and healthy in style!
`;

let info25 = document.getElementById("info25");
info25.innerHTML=result25;

//26
const student = {
    fullName: "Aarav Nair",
    dob: "12 March 2007",
    gender: "Male",
    contact: "+91-9988774466",
    email: "aarav.nair@email.com",
    address: "Kochi, Kerala",
    nationality: "Indian",
};

const admission = {
    course: "B.Sc Computer Science",
    duration: "3 Years",
    startDate: "1 August 2025",
    registrationNo: "AD2025/CS/0193",
    university: "South Tech University",
    campus: "Main Campus",
    shift: "Morning",
};

const guardian = {
    name: "Meera Nair",
    relation: "Mother",
    contact: "+91-9988771234",
};

let result26 =``

let info26 = document.getElementById("info26");
info26.innerHTML=result26;