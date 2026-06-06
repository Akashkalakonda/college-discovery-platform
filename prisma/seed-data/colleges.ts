export type CollegeSeed = {
  slug: string
  name: string
  description: string
  location: string
  state: string
  fees: number
  rating: number
  placements: number
  website: string
  imageUrl: string
  courses: {
    name: string
    duration: string
    fees: number
  }[]
  reviews: {
    userName: string
    rating: number
    comment: string
  }[]
}

export const colleges: CollegeSeed[] = [
  {
    slug: "greenfield-institute-of-technology",
    name: "Greenfield Institute of Technology",
    description:
      "A technology-focused campus with strong computer science labs, undergraduate research groups, and industry mentorship programs.",
    location: "Bengaluru",
    state: "Karnataka",
    fees: 245000,
    rating: 4.6,
    placements: 91,
    website: "https://example.edu/greenfield",
    imageUrl:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", fees: 245000 },
      {
        name: "B.Tech Artificial Intelligence",
        duration: "4 years",
        fees: 265000,
      },
      { name: "M.Tech Data Engineering", duration: "2 years", fees: 210000 },
    ],
    reviews: [
      {
        userName: "Aarav Mehta",
        rating: 4.7,
        comment: "Excellent lab access and very active placement preparation.",
      },
      {
        userName: "Nisha Rao",
        rating: 4.5,
        comment:
          "The curriculum is demanding, but faculty support is consistent.",
      },
    ],
  },
  {
    slug: "western-valley-commerce-college",
    name: "Western Valley Commerce College",
    description:
      "A commerce and management college known for case-study learning, internships, and entrepreneurship cells.",
    location: "Mumbai",
    state: "Maharashtra",
    fees: 155000,
    rating: 4.2,
    placements: 78,
    website: "https://example.edu/western-valley",
    imageUrl:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80",
    courses: [
      { name: "B.Com Professional", duration: "3 years", fees: 155000 },
      { name: "BBA Finance", duration: "3 years", fees: 175000 },
      { name: "MBA Marketing", duration: "2 years", fees: 310000 },
    ],
    reviews: [
      {
        userName: "Kabir Shah",
        rating: 4.1,
        comment: "Strong internship network and useful guest lectures.",
      },
      {
        userName: "Rhea D'Souza",
        rating: 4.3,
        comment: "Good for students who want practical exposure early.",
      },
    ],
  },
  {
    slug: "northstar-liberal-arts-university",
    name: "Northstar Liberal Arts University",
    description:
      "An interdisciplinary university offering flexible majors across economics, psychology, public policy, and media studies.",
    location: "Delhi",
    state: "Delhi",
    fees: 390000,
    rating: 4.4,
    placements: 72,
    website: "https://example.edu/northstar",
    imageUrl:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
    courses: [
      { name: "BA Economics", duration: "3 years", fees: 390000 },
      { name: "BA Psychology", duration: "3 years", fees: 365000 },
      { name: "MA Public Policy", duration: "2 years", fees: 420000 },
    ],
    reviews: [
      {
        userName: "Ishaan Sethi",
        rating: 4.4,
        comment:
          "Flexible electives make it easy to explore before specializing.",
      },
    ],
  },
  {
    slug: "coastal-school-of-design",
    name: "Coastal School of Design",
    description:
      "A design school with studio-led instruction, portfolio reviews, and collaborations with product and media companies.",
    location: "Kochi",
    state: "Kerala",
    fees: 285000,
    rating: 4.3,
    placements: 69,
    website: "https://example.edu/coastal-design",
    imageUrl:
      "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1200&q=80",
    courses: [
      { name: "B.Des Communication Design", duration: "4 years", fees: 285000 },
      { name: "B.Des Product Design", duration: "4 years", fees: 295000 },
      { name: "M.Des Interaction Design", duration: "2 years", fees: 330000 },
    ],
    reviews: [
      {
        userName: "Meera Thomas",
        rating: 4.2,
        comment: "The studio culture is intense and rewarding.",
      },
      {
        userName: "Dev Menon",
        rating: 4.5,
        comment: "Great portfolio mentorship before placements.",
      },
    ],
  },
  {
    slug: "central-health-sciences-college",
    name: "Central Health Sciences College",
    description:
      "A health sciences campus with simulation labs, clinical rotations, and a strong community medicine program.",
    location: "Pune",
    state: "Maharashtra",
    fees: 520000,
    rating: 4.5,
    placements: 84,
    website: "https://example.edu/central-health",
    imageUrl:
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80",
    courses: [
      { name: "B.Sc Nursing", duration: "4 years", fees: 180000 },
      {
        name: "Bachelor of Physiotherapy",
        duration: "4.5 years",
        fees: 225000,
      },
      { name: "MBBS", duration: "5.5 years", fees: 520000 },
    ],
    reviews: [
      {
        userName: "Ananya Kulkarni",
        rating: 4.6,
        comment: "Clinical exposure starts early and is well supervised.",
      },
      {
        userName: "Rohan Patil",
        rating: 4.4,
        comment: "Facilities are strong, though schedules can be packed.",
      },
    ],
  },
  {
    slug: "eastern-analytics-institute",
    name: "Eastern Analytics Institute",
    description:
      "A data and analytics institute emphasizing statistics, machine learning, business intelligence, and applied projects.",
    location: "Kolkata",
    state: "West Bengal",
    fees: 210000,
    rating: 4.1,
    placements: 81,
    website: "https://example.edu/eastern-analytics",
    imageUrl:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
    courses: [
      { name: "B.Sc Data Science", duration: "3 years", fees: 210000 },
      { name: "BCA Analytics", duration: "3 years", fees: 185000 },
      {
        name: "PG Diploma in Business Analytics",
        duration: "1 year",
        fees: 165000,
      },
    ],
    reviews: [
      {
        userName: "Sourav Banerjee",
        rating: 4.0,
        comment: "Project work helped me build a solid portfolio.",
      },
      {
        userName: "Priyanka Ghosh",
        rating: 4.2,
        comment: "Good balance of statistics and practical tools.",
      },
    ],
  },
  {
    slug: "aravali-engineering-college",
    name: "Aravali Engineering College",
    description:
      "An engineering college offering affordable programs, active technical clubs, and regional industry partnerships.",
    location: "Jaipur",
    state: "Rajasthan",
    fees: 135000,
    rating: 3.9,
    placements: 64,
    website: "https://example.edu/aravali-engineering",
    imageUrl:
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=80",
    courses: [
      {
        name: "B.Tech Mechanical Engineering",
        duration: "4 years",
        fees: 135000,
      },
      { name: "B.Tech Civil Engineering", duration: "4 years", fees: 130000 },
      { name: "B.Tech Electronics", duration: "4 years", fees: 145000 },
    ],
    reviews: [
      {
        userName: "Harsh Vyas",
        rating: 3.8,
        comment: "Affordable option with improving placement support.",
      },
    ],
  },
  {
    slug: "southern-business-school",
    name: "Southern Business School",
    description:
      "A management school with live consulting projects, recruiter workshops, and a strong alumni network.",
    location: "Chennai",
    state: "Tamil Nadu",
    fees: 340000,
    rating: 4.3,
    placements: 86,
    website: "https://example.edu/southern-business",
    imageUrl:
      "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?auto=format&fit=crop&w=1200&q=80",
    courses: [
      { name: "BBA Strategy", duration: "3 years", fees: 235000 },
      { name: "MBA Operations", duration: "2 years", fees: 340000 },
      { name: "MBA Human Resources", duration: "2 years", fees: 325000 },
    ],
    reviews: [
      {
        userName: "Lakshmi Narayanan",
        rating: 4.4,
        comment: "The alumni network is genuinely helpful during placements.",
      },
      {
        userName: "Sneha Iyer",
        rating: 4.2,
        comment: "Case competitions are frequent and useful.",
      },
    ],
  },
  {
    slug: "blue-ridge-science-college",
    name: "Blue Ridge Science College",
    description:
      "A science college with undergraduate research tracks in biotechnology, chemistry, mathematics, and environmental science.",
    location: "Dehradun",
    state: "Uttarakhand",
    fees: 125000,
    rating: 4.0,
    placements: 58,
    website: "https://example.edu/blue-ridge-science",
    imageUrl:
      "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?auto=format&fit=crop&w=1200&q=80",
    courses: [
      { name: "B.Sc Biotechnology", duration: "3 years", fees: 125000 },
      { name: "B.Sc Environmental Science", duration: "3 years", fees: 115000 },
      { name: "M.Sc Chemistry", duration: "2 years", fees: 140000 },
    ],
    reviews: [
      {
        userName: "Tara Bisht",
        rating: 4.1,
        comment: "Good research mentorship for undergraduates.",
      },
      {
        userName: "Aditya Rawat",
        rating: 3.9,
        comment: "Peaceful campus and strong science faculty.",
      },
    ],
  },
  {
    slug: "hyderabad-school-of-computing",
    name: "Hyderabad School of Computing",
    description:
      "A computing-focused institute with software engineering studios, cloud labs, and strong ties to technology employers.",
    location: "Hyderabad",
    state: "Telangana",
    fees: 275000,
    rating: 4.7,
    placements: 94,
    website: "https://example.edu/hyderabad-computing",
    imageUrl:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80",
    courses: [
      {
        name: "B.Tech Software Engineering",
        duration: "4 years",
        fees: 275000,
      },
      { name: "B.Tech Cybersecurity", duration: "4 years", fees: 290000 },
      { name: "M.Tech Cloud Computing", duration: "2 years", fees: 250000 },
    ],
    reviews: [
      {
        userName: "Vikram Reddy",
        rating: 4.8,
        comment: "Placement training is structured and starts early.",
      },
      {
        userName: "Diya Nair",
        rating: 4.6,
        comment: "The cloud lab access is a big advantage.",
      },
      {
        userName: "Sameer Khan",
        rating: 4.7,
        comment: "Strong peer group for competitive programming.",
      },
    ],
  },
  {
    slug: "riverfront-media-institute",
    name: "Riverfront Media Institute",
    description:
      "A media and communications institute with newsroom simulations, film labs, and digital content studios.",
    location: "Ahmedabad",
    state: "Gujarat",
    fees: 190000,
    rating: 4.0,
    placements: 67,
    website: "https://example.edu/riverfront-media",
    imageUrl:
      "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80",
    courses: [
      { name: "BA Journalism", duration: "3 years", fees: 190000 },
      { name: "BA Digital Media", duration: "3 years", fees: 205000 },
      {
        name: "PG Diploma in Film Production",
        duration: "1 year",
        fees: 175000,
      },
    ],
    reviews: [
      {
        userName: "Hetal Desai",
        rating: 4.0,
        comment: "Hands-on studio assignments every semester.",
      },
    ],
  },
  {
    slug: "lakeland-agricultural-university",
    name: "Lakeland Agricultural University",
    description:
      "An agricultural university focused on crop science, agribusiness, food technology, and rural innovation.",
    location: "Bhopal",
    state: "Madhya Pradesh",
    fees: 98000,
    rating: 3.8,
    placements: 55,
    website: "https://example.edu/lakeland-agri",
    imageUrl:
      "https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=1200&q=80",
    courses: [
      { name: "B.Sc Agriculture", duration: "4 years", fees: 98000 },
      { name: "B.Tech Food Technology", duration: "4 years", fees: 125000 },
      { name: "MBA Agribusiness", duration: "2 years", fees: 155000 },
    ],
    reviews: [
      {
        userName: "Madhav Singh",
        rating: 3.8,
        comment: "Excellent field exposure and practical learning.",
      },
      {
        userName: "Kavya Jain",
        rating: 3.9,
        comment: "A good choice for agribusiness-focused students.",
      },
    ],
  },
  {
    slug: "himalayan-school-of-law",
    name: "Himalayan School of Law",
    description:
      "A law school with moot court training, legal aid clinics, policy research groups, and litigation internships.",
    location: "Shimla",
    state: "Himachal Pradesh",
    fees: 165000,
    rating: 4.1,
    placements: 61,
    website: "https://example.edu/himalayan-law",
    imageUrl:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80",
    courses: [
      { name: "BA LL.B", duration: "5 years", fees: 165000 },
      { name: "BBA LL.B", duration: "5 years", fees: 175000 },
      { name: "LL.M Constitutional Law", duration: "1 year", fees: 145000 },
    ],
    reviews: [
      {
        userName: "Aditi Thakur",
        rating: 4.2,
        comment: "Moot court culture is very active.",
      },
      {
        userName: "Neel Sharma",
        rating: 4.0,
        comment: "Good faculty access and practical legal aid work.",
      },
    ],
  },
  {
    slug: "metro-institute-of-architecture",
    name: "Metro Institute of Architecture",
    description:
      "An architecture institute with urban design studios, model-making labs, and city planning workshops.",
    location: "Noida",
    state: "Uttar Pradesh",
    fees: 235000,
    rating: 4.2,
    placements: 66,
    website: "https://example.edu/metro-architecture",
    imageUrl:
      "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=80",
    courses: [
      { name: "Bachelor of Architecture", duration: "5 years", fees: 235000 },
      {
        name: "B.Des Interior Architecture",
        duration: "4 years",
        fees: 215000,
      },
      { name: "M.Plan Urban Design", duration: "2 years", fees: 245000 },
    ],
    reviews: [
      {
        userName: "Zoya Khan",
        rating: 4.3,
        comment: "Studios are rigorous and portfolio outcomes are strong.",
      },
      {
        userName: "Arjun Malhotra",
        rating: 4.1,
        comment: "Good city-based projects and critiques.",
      },
    ],
  },
  {
    slug: "sunrise-hospitality-academy",
    name: "Sunrise Hospitality Academy",
    description:
      "A hospitality academy with culinary labs, hotel operations simulations, and industry internships.",
    location: "Goa",
    state: "Goa",
    fees: 175000,
    rating: 4.0,
    placements: 74,
    website: "https://example.edu/sunrise-hospitality",
    imageUrl:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    courses: [
      {
        name: "B.Sc Hospitality Management",
        duration: "3 years",
        fees: 175000,
      },
      { name: "Diploma in Culinary Arts", duration: "1 year", fees: 130000 },
      { name: "MBA Tourism Management", duration: "2 years", fees: 225000 },
    ],
    reviews: [
      {
        userName: "Joel Fernandes",
        rating: 4.0,
        comment: "Internships are the strongest part of the program.",
      },
      {
        userName: "Maya Pereira",
        rating: 4.1,
        comment: "Culinary labs are well equipped.",
      },
    ],
  },
]
