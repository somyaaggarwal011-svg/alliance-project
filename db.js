/* ==========================================================================
   Alliance University Portal - Mock Database (db.js)
   Contains: System-wide structured records for Academics, Faculty, Hostel,
             Admissions, Events, Placements, Research, News, and Gallery.
   ========================================================================== */

(function() {
    const UniversityDB = {
        // --- About Stats & General Info ---
        general: {
            founded: "1997",
            rankings: [
                { organization: "NIRF 2025", rank: "Top 100 Universites in India", category: "Overall" },
                { organization: "Outlook-ICARE 2025", rank: "Rank 3rd (Private Law School)", category: "Law" },
                { organization: "Times B-School 2025", rank: "Rank 12th (National B-School)", category: "Business" }
            ],
            accreditations: ["UGC Recognized", "IACBE Accredited", "AMBA Member", "NAAC 'A+' Accredited"],
            leaders: [
                {
                    name: "Prof. (Dr.) Sudhir G. Angur",
                    title: "Chancellor",
                    avatar: "SA",
                    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
                    bio: "Dr. Sudhir G. Angur is a visionary academic leader with over three decades of global experience in developing world-class universities."
                },
                {
                    name: "Dr. Priestly Shan",
                    title: "Vice-Chancellor",
                    avatar: "PS",
                    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
                    bio: "An eminent researcher and educationalist, Dr. Shan directs all academic development, international collaborations, and research portfolios."
                },
                {
                    name: "Ms. Madhu S. Registrar",
                    title: "Registrar",
                    avatar: "MR",
                    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
                    bio: "Ms. Madhu manages the university's administrative operations, registration processes, student relations, and campus facility departments."
                }
            ],
            statistics: [
                { value: "25000", suffix: "+", label: "Global Alumni" },
                { value: "450", suffix: "+", label: "Expert Faculty" },
                { value: "95", suffix: "%", label: "Placement Rate" },
                { value: "55", suffix: "Acres", label: "Lush Campus" }
            ]
        },

        // --- Academic Divisions and Programs Catalog ---
        schools: [
            { id: "asob", name: "Alliance School of Business" },
            { id: "asoe", name: "Alliance College of Engineering & Design" },
            { id: "asol", name: "Alliance School of Law" },
            { id: "asla", name: "Alliance School of Liberal Arts" }
        ],

        programs: [
            {
                code: "BBA",
                name: "Bachelor of Business Administration",
                school: "asob",
                level: "ug",
                duration: "3 Years (6 Semesters)",
                tuitionFee: 350000, // per year
                eligibility: "10+2 or equivalent examination from a recognized Board with a minimum of 50% marks in aggregate.",
                outcomes: "Develop strategic thinking, leadership skills, and an entrepreneurial mindset to manage businesses on a global scale.",
                curriculum: {
                    semesters: [
                        {
                            num: 1,
                            subjects: [
                                { name: "Microeconomics", credits: 4, type: "Core", code: "BBA101" },
                                { name: "Management Principles", credits: 4, type: "Core", code: "BBA102" },
                                { name: "Business Mathematics", credits: 3, type: "Core", code: "BBA103" },
                                { name: "English Communication", credits: 3, type: "Ability Enhancement", code: "ENG101" }
                            ]
                        },
                        {
                            num: 2,
                            subjects: [
                                { name: "Macroeconomics", credits: 4, type: "Core", code: "BBA201" },
                                { name: "Organizational Behavior", credits: 4, type: "Core", code: "BBA202" },
                                { name: "Financial Accounting", credits: 4, type: "Core", code: "BBA203" },
                                { name: "Environmental Studies", credits: 2, type: "Ability Enhancement", code: "EVS101" }
                            ]
                        },
                        {
                            num: 3,
                            subjects: [
                                { name: "Marketing Management", credits: 4, type: "Core", code: "BBA301" },
                                { name: "Corporate Finance", credits: 4, type: "Core", code: "BBA302" },
                                { name: "Human Resource Management", credits: 3, type: "Core", code: "BBA303" },
                                { name: "IT in Business (Lab)", credits: 3, type: "Lab Course", code: "BBAL304" }
                            ]
                        }
                    ]
                }
            },
            {
                code: "MBA",
                name: "Master of Business Administration",
                school: "asob",
                level: "pg",
                duration: "2 Years (4 Semesters)",
                tuitionFee: 750000,
                eligibility: "Bachelor's degree with 50% marks in aggregate. A valid score in GMAT/CAT/XAT/MAT/CMAT/NMAT/AMAT.",
                outcomes: "Acquire executive decision-making skills, deep domain specialization, and leadership capabilities to spearhead organizations.",
                curriculum: {
                    semesters: [
                        {
                            num: 1,
                            subjects: [
                                { name: "Financial Reporting & Analysis", credits: 4, type: "Core", code: "MBA101" },
                                { name: "Marketing Management - I", credits: 4, type: "Core", code: "MBA102" },
                                { name: "Quantitative Techniques", credits: 4, type: "Core", code: "MBA103" },
                                { name: "Business Communication & Ethics", credits: 3, type: "Core", code: "MBA104" }
                            ]
                        },
                        {
                            num: 2,
                            subjects: [
                                { name: "Strategic Management", credits: 4, type: "Core", code: "MBA201" },
                                { name: "Operations Management", credits: 4, type: "Core", code: "MBA202" },
                                { name: "Managerial Economics", credits: 4, type: "Core", code: "MBA203" },
                                { name: "Business Intelligence Tools (Lab)", credits: 3, type: "Lab Course", code: "MBAL204" }
                            ]
                        }
                    ]
                }
            },
            {
                code: "BTECH-CSE",
                name: "B.Tech in Computer Science & Engineering",
                school: "asoe",
                level: "ug",
                duration: "4 Years (8 Semesters)",
                tuitionFee: 425000,
                eligibility: "10+2 with Physics, Mathematics (compulsory) and Chemistry/Biotech with min 50% marks. Valid JEE/AUEET score.",
                outcomes: "Design, build, and optimize software systems, cloud structures, and AI models to solve complex real-world computing problems.",
                curriculum: {
                    semesters: [
                        {
                            num: 1,
                            subjects: [
                                { name: "Engineering Physics", credits: 4, type: "Basic Science", code: "PHY101" },
                                { name: "Calculus & Linear Algebra", credits: 4, type: "Basic Science", code: "MAT101" },
                                { name: "Computer Programming in C", credits: 3, type: "Core", code: "CSE101" },
                                { name: "Programming Lab in C", credits: 2, type: "Lab Course", code: "CSEL101" }
                            ]
                        },
                        {
                            num: 2,
                            subjects: [
                                { name: "Engineering Chemistry", credits: 4, type: "Basic Science", code: "CHY101" },
                                { name: "Differential Equations & Numerical Methods", credits: 4, type: "Basic Science", code: "MAT201" },
                                { name: "Basic Electrical & Electronics", credits: 3, type: "Engineering Science", code: "EEE201" },
                                { name: "Electronics Engineering Lab", credits: 2, type: "Lab Course", code: "EEEL201" }
                            ]
                        },
                        {
                            num: 3,
                            subjects: [
                                { name: "Data Structures & Algorithms", credits: 4, type: "Core", code: "CSE301" },
                                { name: "Discrete Mathematical Structures", credits: 4, type: "Core", code: "MAT303" },
                                { name: "Computer Organization & Architecture", credits: 3, type: "Core", code: "CSE302" },
                                { name: "Data Structures Lab", credits: 2, type: "Lab Course", code: "CSEL301" },
                                { name: "Web Development (Elective)", credits: 3, type: "Elective", code: "CSE305" }
                            ]
                        }
                    ]
                }
            },
            {
                code: "MTECH-AI",
                name: "M.Tech in Artificial Intelligence & Data Science",
                school: "asoe",
                level: "pg",
                duration: "2 Years (4 Semesters)",
                tuitionFee: 280000,
                eligibility: "B.E./B.Tech in CSE/ECE/IT/EEE with at least 50% marks. Valid GATE/AUEET score preferred.",
                outcomes: "Acquire specialized command over deep learning models, natural language processing, predictive analytics, and big data architecture.",
                curriculum: {
                    semesters: [
                        {
                            num: 1,
                            subjects: [
                                { name: "Mathematical Foundations of Data Science", credits: 4, type: "Core", code: "MDS101" },
                                { name: "Advanced Machine Learning", credits: 4, type: "Core", code: "MDS102" },
                                { name: "Neural Networks & Deep Learning", credits: 4, type: "Core", code: "MDS103" },
                                { name: "Python for Data Science (Lab)", credits: 3, type: "Lab Course", code: "MDSL104" }
                            ]
                        },
                        {
                            num: 2,
                            subjects: [
                                { name: "Natural Language Processing", credits: 4, type: "Core", code: "MDS201" },
                                { name: "Big Data Systems & Analytics", credits: 4, type: "Core", code: "MDS202" },
                                { name: "Computer Vision (Elective)", credits: 3, type: "Elective", code: "MDS205" },
                                { name: "AI Application Lab", credits: 2, type: "Lab Course", code: "MDSL203" }
                            ]
                        }
                    ]
                }
            },
            {
                code: "BALLB",
                name: "BA LLB (Hons.) - Integrated Law Program",
                school: "asol",
                level: "ug",
                duration: "5 Years (10 Semesters)",
                tuitionFee: 380000,
                eligibility: "10+2 with 45% marks (40% for SC/ST). Valid CLAT/LSAT-India/ACLAT score.",
                outcomes: "Acquire comprehensive knowledge of social sciences integrated with national and international legal paradigms.",
                curriculum: {
                    semesters: [
                        {
                            num: 1,
                            subjects: [
                                { name: "Legal Methods & Systems", credits: 4, type: "Law Core", code: "LAW101" },
                                { name: "Law of Torts & Consumer Protection", credits: 4, type: "Law Core", code: "LAW102" },
                                { name: "Political Science - I (Principles)", credits: 4, type: "Arts Core", code: "POL101" },
                                { name: "General English", credits: 3, type: "Ability Enhancement", code: "ENG103" }
                            ]
                        },
                        {
                            num: 2,
                            subjects: [
                                { name: "Law of Contracts - I", credits: 4, type: "Law Core", code: "LAW201" },
                                { name: "Constitutional Law - I", credits: 4, type: "Law Core", code: "LAW202" },
                                { name: "Sociology - I (Introduction)", credits: 4, type: "Arts Core", code: "SOC201" }
                            ]
                        }
                    ]
                }
            },
            {
                code: "PHD",
                name: "Doctoral Program (Ph.D.) in Engineering / Management",
                school: "asoe",
                level: "phd",
                duration: "Min 3 Years",
                tuitionFee: 150000,
                eligibility: "Master's degree in relevant discipline with a minimum of 55% marks or equivalent CGPA.",
                outcomes: "Produce novel, publishable, and patentable contributions to human knowledge and technology systems under expert mentorship.",
                curriculum: {
                    semesters: [
                        {
                            num: 1,
                            subjects: [
                                { name: "Research Methodology & Ethics", credits: 6, type: "Course Work", code: "PHD101" },
                                { name: "Advanced Domain Specific Course", credits: 4, type: "Course Work", code: "PHD102" }
                            ]
                        }
                    ]
                }
            }
        ],

        // --- Faculty Directory ---
        faculty: [
            {
                id: "fac001",
                name: "Dr. Amitabh Sharma",
                designation: "Professor & Dean",
                school: "asob",
                department: "Finance & Accounting",
                qualification: "Ph.D. in Finance (IIT Bombay), CFA Charterholder",
                experience: "18 Years (Academic & Corporate Research)",
                research: "Behavioral Finance, Market Efficiency, Corporate Restructuring",
                publications: "Published 35+ papers in Scopus & ABDC indexed journals.",
                email: "amitabh.sharma@alliance.edu.in",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: "fac002",
                name: "Dr. Sneha Raghavan",
                designation: "Associate Professor",
                school: "asob",
                department: "Marketing Management",
                qualification: "Ph.D. in Consumer Behavior (FMS, Delhi)",
                experience: "12 Years",
                research: "Digital Marketing Models, Neuromarketing, Social Media Analytics",
                publications: "20+ journal publications and 2 book chapters on Retail Analytics.",
                email: "sneha.r@alliance.edu.in",
                image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: "fac003",
                name: "Dr. Rajesh V. Patil",
                designation: "Professor & Head",
                school: "asoe",
                department: "Computer Science & Engineering",
                qualification: "Ph.D. in Computer Science (IISc Bangalore)",
                experience: "20 Years",
                research: "Distributed Systems, High-Performance Computing, Cloud Architecture",
                publications: "Holds 3 Indian Patents, 50+ papers in IEEE Transactions.",
                email: "rajesh.patil@alliance.edu.in",
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: "fac004",
                name: "Dr. Elena Gilbert",
                designation: "Assistant Professor",
                school: "asoe",
                department: "AI & Data Science",
                qualification: "Ph.D. in Deep Learning (Stanford University)",
                experience: "7 Years",
                research: "Computer Vision, Generative AI models, Neural Architecture Search",
                publications: "Recipient of CVPR Best Paper nomination, 15+ citations.",
                email: "elena.g@alliance.edu.in",
                image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
            },
            {
                id: "fac005",
                name: "Dr. Karan M. Divan",
                designation: "Professor & Director of Studies",
                school: "asol",
                department: "Constitutional & Civil Law",
                qualification: "LL.D. (Oxford University), LL.M. (Harvard Law School)",
                experience: "22 Years (Advisory Counsel at Supreme Court)",
                research: "Constitutional jurisprudence, Comparative Administrative Law",
                publications: "Author of 'Indian Judicial Activism & Public Interest Litigations'.",
                email: "karan.divan@alliance.edu.in",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
            }
        ],

        // --- Hostel Accommodation Module ---
        hostels: [
            {
                id: "boys",
                name: "Vrindavan Boys Residence Complex",
                gender: "Boys Hostel",
                description: "Spacious, modern residence rooms set in lush campus greenery with complete sports fields adjacent.",
                images: ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"],
                status: "available", // available, full
                availabilityText: "65 Rooms Available",
                warden: {
                    name: "Mr. Ramesh K. Gowda",
                    contact: "+91 80 4607 5122",
                    email: "warden.boys@alliance.edu.in"
                },
                roomTypes: [
                    { type: "Single Occupancy (AC)", fee: 180000 },
                    { type: "Double Sharing (Non-AC)", fee: 125000 },
                    { type: "Triple Sharing (Non-AC)", fee: 95000 }
                ],
                amenities: ["Hi-Speed WiFi (100 Mbps)", "Biometric Security 24/7", "In-House Gym", "Free Laundry Facility", "Indoor Sports Room", "Solar Hot Water Grid"],
                foodMenu: {
                    monday: "Poha, Chole Bhature, Tea/Milk, Roti/Dal/Mix-Veg, Rice/Sambar",
                    tuesday: "Idli/Vada, Veg Biryani/Raita, Fruit Juices, Paneer Masala/Roti",
                    wednesday: "Upma, Egg Curry/Roti/Rice/Dal, Gulab Jamun, Jeera Rice/Dal Fry",
                    thursday: "Aloo Paratha, Veg Kadhai/Puri/Kheer, Chutney, Dal Makhani/Jeera Rice",
                    friday: "Dosa/Sambar, Kadhi Pakora/Rice/Papad, Custard, Butter Paneer/Naan",
                    saturday: "Pav Bhaji, Chole Chawal, Tea, Veg Pulao/Sambar",
                    sunday: "Sprouted Salad, Special North/South Meals, Ice Cream, Veg Manchurian/Fried Rice"
                },
                rules: [
                    "Curfew time is strict at 9:30 PM.",
                    "Outside visitors/parents are allowed only in the guest lounge till 7:00 PM.",
                    "Ragging is strictly prohibited and counts as a legal offense."
                ]
            },
            {
                id: "girls",
                name: "Ganga Girls Residency",
                gender: "Girls Hostel",
                description: "Extremely secure, premium residence rooms situated inside the inner security campus layer.",
                images: ["https://images.unsplash.com/photo-1598902108854-10e335adac99?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"],
                status: "available",
                availabilityText: "Filling Fast (12 Rooms Left)",
                warden: {
                    name: "Mrs. Shanthi Srinivasan",
                    contact: "+91 80 4607 5123",
                    email: "warden.girls@alliance.edu.in"
                },
                roomTypes: [
                    { type: "Single Occupancy (AC)", fee: 185000 },
                    { type: "Double Sharing (AC)", fee: 145000 },
                    { type: "Double Sharing (Non-AC)", fee: 125000 }
                ],
                amenities: ["Premium Security Guarding", "100 Mbps Fibre WiFi", "In-House Salon & Spa", "Reading Lounges", "24/7 Medical Care Access", "Smart Laundry Rooms"],
                foodMenu: {
                    monday: "Poha, Chole Bhature, Tea/Milk, Roti/Dal/Mix-Veg, Rice/Sambar",
                    tuesday: "Idli/Vada, Veg Biryani/Raita, Fruit Juices, Paneer Masala/Roti",
                    wednesday: "Upma, Egg Curry/Roti/Rice/Dal, Gulab Jamun, Jeera Rice/Dal Fry",
                    thursday: "Aloo Paratha, Veg Kadhai/Puri/Kheer, Chutney, Dal Makhani/Jeera Rice",
                    friday: "Dosa/Sambar, Kadhi Pakora/Rice/Papad, Custard, Butter Paneer/Naan",
                    saturday: "Pav Bhaji, Chole Chawal, Tea, Veg Pulao/Sambar",
                    sunday: "Sprouted Salad, Special North/South Meals, Ice Cream, Veg Manchurian/Fried Rice"
                },
                rules: [
                    "Curfew time is strict at 9:00 PM.",
                    "Overnight stay outside requires written permission from parents submitted 24h prior.",
                    "Eco-friendly room maintenance is requested."
                ]
            },
            {
                id: "international",
                name: "Alliance International Residency",
                gender: "International Hostel",
                description: "Executive apartments styled for international scholars, doctoral fellows, and visiting faculty.",
                images: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"],
                status: "available",
                availabilityText: "8 Rooms Available",
                warden: {
                    name: "Mr. David Miller",
                    contact: "+91 80 4607 5124",
                    email: "international.warden@alliance.edu.in"
                },
                roomTypes: [
                    { type: "Studio Suite Apartment", fee: 290000 },
                    { type: "Premium Double Sharing", fee: 195000 }
                ],
                amenities: ["Multi-Cuisine Mess Hall", "High-Speed Internet (200 Mbps)", "Modular Kitchenette", "Housekeeping Services", "International TV Channels lounge", "Study Workspaces"],
                foodMenu: {
                    monday: "Cereal/Toast/Eggs, Continental Grilled Chicken/Veg Pasta, Garlic Bread, Rice/Broccoli",
                    tuesday: "Waffles/Pancakes, Caesar Salad/Grilled Fish, Potato Mash, Pasta/Baked Veg",
                    wednesday: "Oatmeal/Fruits, Baked lasagna/Herb Rice, Pudding, Tortilla Wrap/Fries",
                    thursday: "Scrambled Eggs/Croissant, Mushroom Risotto/Soup, Fruit Custard, Stir-fried Noodles",
                    friday: "Omelette/Juice, Grilled Tofu/Vegetables/Quinoa, Pastry, Pizza/Sides",
                    saturday: "French Toast, Burger/Coleslaw/Wedges, Muffin, Fried Rice/Dumplings",
                    sunday: "Special Weekend Brunch (Buffet Style), Custom Orders, Soufflé, Multi-Cuisine Dinner"
                },
                rules: [
                    "Guests registry required at gate operations.",
                    "Quiet hours: 10:00 PM - 6:00 AM.",
                    "Proper kitchen usage etiquette is mandatory."
                ]
            }
        ],

        // --- Events Timeline ---
        events: [
            {
                id: "ev001",
                title: "Alliance Fest: 'Alliance Carnival 2026'",
                category: "cultural",
                date: "2026-10-15T09:00:00",
                dateText: "Oct 15 - 17, 2026",
                venue: "Main Central Lawns, Chikkahagade Campus",
                description: "The flagship cultural extravaganza of the university. Featuring musical concerts, theatrical showcases, literature workshops, and global street food stalls.",
                banner: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                registeredCount: 1450,
                registrationOpen: true
            },
            {
                id: "ev002",
                title: "AUEET Hackathon: 'Code-Storm 2026'",
                category: "technical",
                date: "2026-08-28T08:00:00",
                dateText: "Aug 28 - 29, 2026",
                venue: "Babbage Computing Block, Lab 4",
                description: "A 36-hour hackathon challenging students to build working prototypes resolving local municipal, agricultural, and industrial infrastructure gaps.",
                banner: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                registeredCount: 380,
                registrationOpen: true
            },
            {
                id: "ev003",
                title: "International Business Conclave 2026",
                category: "seminars",
                date: "2026-09-05T10:00:00",
                dateText: "Sep 05, 2026",
                venue: "Auditorium 1, ASoB Building",
                description: "Distinguished global leaders, economists, and brand officers debate emerging tech applications, supply constraints, and ethical leadership paradigms.",
                banner: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                registeredCount: 750,
                registrationOpen: true
            },
            {
                id: "ev004",
                title: "All-India Inter-University Football Cup",
                category: "sports",
                date: "2026-11-20T07:30:00",
                dateText: "Nov 20 - 24, 2026",
                venue: "Olympic Arena Grass Stadium",
                description: "Alliance University proudly hosts the zonal qualifying round of the Inter-University Football Tournament, welcoming top institutions from across India.",
                banner: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                registeredCount: 120,
                registrationOpen: true
            }
        ],

        // --- Careers & Placements Module ---
        placements: {
            highestPackage: "INR 60.1 LPA",
            averagePackage: "INR 8.5 LPA",
            placementPercentage: "95.4%",
            recruiters: ["Microsoft", "Amazon", "IBM", "Infosys", "Deloitte", "KPMG", "Wipro", "TCS", "Accenture", "Cognizant", "HDFC Bank", "ICICI Bank"],
            trends: [
                { year: 2021, highest: 24.5, average: 6.8 },
                { year: 2022, highest: 32.0, average: 7.2 },
                { year: 2023, highest: 38.2, average: 7.8 },
                { year: 2024, highest: 52.0, average: 8.2 },
                { year: 2025, highest: 60.1, average: 8.5 }
            ],
            successStories: [
                {
                    name: "Rahul Deshmukh",
                    batch: "B.Tech CSE, Class of 2025",
                    company: "Microsoft",
                    package: "INR 44 LPA",
                    story: "Alliance's advanced computing curriculum and the dedicated coding bootcamps prepared me thoroughly for the rigorous interview process.",
                    avatar: "RD"
                },
                {
                    name: "Ananya Sen",
                    batch: "MBA Finance, Class of 2025",
                    company: "Deloitte US",
                    package: "INR 18.5 LPA",
                    story: "The internship opportunities and the guest lectures by industry specialists helped bridge the gap between academic theory and real-world corporate strategy.",
                    avatar: "AS"
                },
                {
                    name: "George Joseph",
                    batch: "BA LLB, Class of 2024",
                    company: "Shardul Amarchand Mangaldas",
                    package: "Associate Partner Path",
                    story: "Moot court competitions and direct mentoring sessions from high court lawyers at Alliance shaped my professional argumentative structures and research skillsets.",
                    avatar: "GJ"
                }
            ]
        },

        // --- Research, Patents, & Journals ---
        research: {
            summary: {
                publicationsCount: "1200+",
                patentsFiled: "85+",
                activeGrants: "INR 25 Crores+",
                researchLabs: "14 Centres of Excellence"
            },
            publications: [
                { title: "Quantum Computing Frameworks for Large Grid Operations", author: "Dr. Rajesh V. Patil", journal: "IEEE Transactions on Computations", year: "2025", link: "#" },
                { title: "Deep Generative Networks in Medical Imaging Diagnostics", author: "Dr. Elena Gilbert", journal: "Nature Machine Intelligence", year: "2025", link: "#" },
                { title: "Constitutional Safeguards of Digital Currency Systems", author: "Dr. Karan M. Divan", journal: "Harvard Journal of Law & Technology", year: "2024", link: "#" },
                { title: "Predictive consumer modeling using neural brand telemetry", author: "Dr. Sneha Raghavan", journal: "Journal of Retailing and Consumer Services", year: "2025", link: "#" }
            ],
            patents: [
                { title: "Automated Non-contact Medical Diagnostic Chamber", inventors: "Dr. Rajesh V. Patil, Prof. R. Sharma", status: "Published (Application No. 20244100)", year: "2024" },
                { title: "AI-driven Low-Cost Soil Telemetry Unit", inventors: "Dr. Sneha Raghavan, Dr. Priestly Shan", status: "Granted (Patent No. 445209)", year: "2025" }
            ]
        },

        // --- Masonry Gallery Dataset ---
        gallery: [
            { title: "Central Library Reading Lounge", category: "campus", type: "image", url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
            { title: "Annual Cultural Fest Performance", category: "events", type: "image", url: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
            { title: "Advanced Robotics Research Lab", category: "campus", type: "image", url: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
            { title: "Football Championship Winners", category: "sports", type: "image", url: "https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
            { title: "Standard Double Sharing Room Layout", category: "hostel", type: "image", url: "https://images.unsplash.com/photo-1598902108854-10e335adac99?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
            { title: "Class of 2025 Convocation Ceremony", category: "graduation", type: "image", url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
            { title: "Alliance Campus Virtual Drone Tour", category: "campus", type: "video", url: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" }
        ],

        // --- News, Calendar, and Notices ---
        news: {
            articles: [
                {
                    title: "Alliance University signs MoU with MIT for AI Research",
                    date: "July 12, 2026",
                    excerpt: "A landmark research exchange partnership established today enabling dual fellowship pathways for computer science scholars.",
                    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                },
                {
                    title: "Placement Cell Records Highest Package of 60.1 LPA for Class of 2026",
                    date: "June 28, 2026",
                    excerpt: "Alliance Placement Cell achieves a near perfect placement record for B.Tech and MBA graduates, matching top international roles.",
                    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                }
            ],
            notices: [
                { title: "Syllabus revision updates for B.Tech & MBA programs 2026-27 session.", date: "July 14, 2026", urgent: true },
                { title: "Hostel check-in guidelines for newly admitted undergraduate students.", date: "July 10, 2026", urgent: false },
                { title: "Mid-Term Examination schedule release for postgraduate courses.", date: "July 08, 2026", urgent: true },
                { title: "Registrations open for AUEET scholarship tests phase II.", date: "July 01, 2026", urgent: false }
            ],
            calendar: [
                { event: "Orientation Ceremony (All Batches)", date: "Aug 16, 2026" },
                { event: "Commencement of Regular Lectures", date: "Aug 18, 2026" },
                { event: "Hackathon 'Code-Storm 2026'", date: "Aug 28 - 29, 2026" },
                { event: "Last Date for Exam Fee submission", date: "Sep 15, 2026" },
                { event: "Mid-Semester Examinations", date: "Oct 01 - 10, 2026" }
            ]
        },

        // --- Admissions FAQ ---
        faqs: [
            {
                q: "What is the process to apply online?",
                a: "Go to the Admissions page, click the 'Apply Now' button, create an account, fill out your academic details, scan and upload required files, and pay the registration application fee of INR 1000 online."
            },
            {
                q: "Are scholarship programs available for students?",
                a: "Yes! Alliance offers merit-based scholarships based on national entrance test scores (CAT, JEE, CLAT), board exam results, and athletic awards. The scholarships range from 15% to 50% waiver on tuition fees."
            },
            {
                q: "What are the security configurations in hosteling?",
                a: "All hostels have biometric turnstiles, 24/7 CCTV surveillance in common areas, dedicated security guards at gates, and electronic entry logs. The wardens live on-premises to address any emergencies."
            },
            {
                q: "Can I choose my room type in the hostel?",
                a: "Room allocations are completed based on booking preference and fees clearance during the registration process, subject to room type availability. Options include Single AC, Double Sharing, and Triple Sharing rooms."
            }
        ]
    };

    // Attach to global window scope
    window.UniversityDB = UniversityDB;
})();
