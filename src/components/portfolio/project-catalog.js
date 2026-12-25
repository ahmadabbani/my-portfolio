// Canonical project descriptions and metadata. Descriptions are preserved from the original portfolio.
export const projectCatalog = [
  {
    id: 5,
    title: "ZakTalks",
    category: "Full-Stack Web Application",
    fullDesc: `ZakTalks is a learning management system for selling and delivering online courses. I built it with Next.js and Supabase, integrating Stripe payments, a custom YouTube course player, and automated emails through Resend and Vercel Cron. Cloudflare Turnstile protects sign-ins, and the admin dashboard includes course analytics and role-based access control.

Courses combine video lessons with assessments. I built a custom player using the YouTube IFrame Player API to track playback events, including pauses and changes in playback speed. The server verifies watch time to measure lesson progress and determine when to unlock the next lesson. From their dashboard, learners can track progress across courses, review assessment results, access certificates, and check their payment history or download receipts.

The admin panel covers course publishing, assessments, enrollments, certificates, and payments. Admins can set rules for coupons, reward points, and first-purchase discounts. Analytics dashboards show how courses compare on enrollment, average progress, and completion rates. Staff can explore individual modules, video engagement, and assessment results to see where learners may need support.

I implemented role-based access control so admins can create staff accounts and choose which tools and actions are available to the Creator role. For example, creators can be given permission to edit lessons without access to payment records. A searchable audit log shows who created, updated, or deleted courses, modules, and lessons, and when.

I automated emails across registration, payments, and course progress using Resend. New learners receive verification and welcome emails, and purchases trigger payment receipts and account setup instructions when needed. A scheduled Vercel Cron job checks for inactive learners and sends personalized reminders based on their progress, with a direct link back to the course. It also retries failed receipt deliveries.

Cloudflare Turnstile and server-side rate limiting protect sign-ins from automated abuse. The payment workflow verifies Stripe webhooks and checks the amount paid before granting course access, with safeguards against processing the same event twice.`,
    stack: ["nextjs.png", "supabase.png", "stripe.svg", "resend", "cloudflare", "vercel5.png"],
    image: "zaktalks-dashboard.png",
    liveUrl: "https://zaktalks.com",
  },
  {
    id: 1,
    title: "SEEN Agency",
    category: "full-stack Web Application",
    fullDesc: `Modern website developed for SEEN, a digital marketing agency, built with React and Framer Motion for smooth, brand-aligned animations, with Supabase powering the backend services. The website focuses on showcasing the agency’s identity, offerings, partnerships, and team, providing a clear and engaging presentation of the company and its work. It includes a dynamic portfolio section with a filtering system that allows visitors to explore projects in a clean and structured way.
The platform also features a Careers section, where users can view open positions and submit applications directly, including CV uploads and relevant details.
Powered by Supabase for backend services, authentication, and database management. A secure, role-based admin dashboard allows administrators to fully manage the portfolio (add, edit, and delete projects), manage career listings (create, update, and remove positions), and review and manage job applications submitted by users. The system also supports admin user management, including creating new admin accounts.`,
    stack: ["react.png", "motion.svg", "supabase.png"],
    image: "seen.png",
    liveUrl: "https://seenmedia.agency/",
  },
  {
    id: 22,
    title: "We Are Monarc",
    category: "shopify ecommerce",
    fullDesc: `Built a modern Shopify cosmetics eCommerce store fully customized from scratch, focusing on creating a premium shopping experience with a unique design and optimized user interface.

The theme was developed locally using Shopify CLI with custom Shopify Liquid theme development, allowing full control over the storefront structure, layouts, and functionality beyond the limitations of the default editor. Custom homepage sections, advanced layouts, product page variants, and detailed UI components were designed and built from the ground up to achieve the quality and feel of a premium paid Shopify theme.

The final result is a fully customized, polished, and scalable Shopify store with a professional design tailored specifically for the brand and its customers.`,
    stack: ["shopify.png", "liquid.png"],
    image: "monarc.jpg",
    liveUrl: "https://wearemonarc.shop",
  },
  {
    id: 24,
    title: "Ali Media",
    category: "Customized Shopify",
    fullDesc: `I designed and built a custom Shopify website for Ali Media, a creative agency specializing in photography and video production. I carried the agency’s visual identity across the site through bold typography, a black-and-white palette, and motion inspired by the pacing of its videos. The layouts put the agency’s work first and make it easy for visitors to explore services, compare packages, and book a call.

I built an interactive portfolio inspired by Instagram Highlights and Stories. Each thumbnail expands into a vertical viewer where visitors can swipe through projects or press and hold to pause. Directional 3D transitions carry one clip into the next, with progress bars synced to playback.

I developed the theme locally with Shopify CLI, using Liquid for reusable sections and JavaScript and CSS for the responsive layouts, custom playback controls, and animations.`,
    stack: ["shopify.png", "liquid.png", "javascript.png", "css.png"],
    image: "ali-media.jpg",
    liveUrl: "https://aliabodaher.com/",
  },
  {
    id: 25,
    title: "Analytics Expertise ERP",
    category: "Full-Stack Web Application",
    fullDesc: `I’m building a custom enterprise resource planning (ERP) system for Analytics Expertise. It connects sales, client contracts, service delivery, finance, and payroll so teams can follow a project from the first quotation through to payment and see what it costs to deliver.

Sales staff and administrators can track leads, prepare itemized quotations, and turn an approved quote into a service agreement. The client receives a private link to review the deliverables, contract PDFs, and payment schedule, then sign electronically. A single database transaction records the signature, closes the deal, links the client record, activates the agreed services, and clears outstanding sales follow-ups.

Finance can issue separate invoices for each payment stage, apply partial payments, and manage receipts, credits, refunds, and expenses. The double-entry ledger keeps service revenue separate from client advertising funds. Management reports count service fees as payments come in, so an unpaid invoice doesn’t inflate revenue.

Each employee record includes a work schedule, compensation history, and transport allowances. A shared calendar tracks attendance, time off, and field assignments. Each month, staff can review timesheets, preview pay, check adjustments, and finalize payslips. Salary payments are tracked separately, including outstanding balances. The system also supports daily and monthly freelance rates.

Delivery teams log client hours and book field sessions. The ERP combines those records with role-based cost rates to compare service costs against agreed prices and report margins by client and package. Managers can review sales conversion, profit and loss, and break-even figures, then export monthly reports to Excel.

I built the application with Next.js, TypeScript, and Supabase. PostgreSQL row-level security and role-based permissions control access to client, financial, and employee records. A shared follow-up view brings together pending sales tasks, collections, contract end dates, and payroll reviews.

The system is still in development and testing. Automated client reminders and recurring invoice generation are not yet implemented. The screenshot shows an early version of the dashboard and does not reflect the final design or the full scope of the system.`,
    stack: ["nextjs.png", "typescript", "react.png", "supabase.png", "postgres.png"],
    image: "analytics-expertise-erp.png",
    liveUrl: "https://erp.analytics-expertise.com/",
  },
  {
    id: 8,
    title: "LSD NGO",
    category: "Frontend Web Application",
    fullDesc: ` Leadership for Sustainable Development (LSD) is a Lebanese NGO
                focused on social justice and civic engagement. I developed a
                user-friendly, modern website that showcases their projects,
                galleries, programs, and donation options, providing clear
                access to all their initiatives. The site is designed with
                simplicity and responsiveness in mind, making it easy for
                visitors to explore content, learn about their work, and engage
                with the organization online.`,
    stack: ["javascript.png", "php.png"],
    image: "lsd.jpg",
    liveUrl: "https://lsdlebanon.org/",
  },
  {
    id: 23,
    title: "TenMiles Agency",
    category: "Customized Shopify",
    fullDesc: `Built a fully customized Shopify website for TenMiles, a marketing agency, designed to showcase the brand, services, and portfolio through a modern and interactive digital experience.

The website was developed locally using Shopify CLI with custom Shopify Liquid theme development, creating a unique storefront beyond standard Shopify limitations. It features advanced animations, interactive 3D models, and dynamic UI dashboards designed to present agency results, case studies, and services in an engaging and professional way.

Integrated Google Calendly into the website with a customized embedded booking experience, allowing visitors to schedule meetings directly within the site through a branded interface instead of being redirected to an external page. The service and portfolio sections were built with custom layouts, visual storytelling, animated dashboards, and interactive elements to deliver a premium agency experience combining modern design, advanced functionality, and seamless user interaction.`,
    stack: ["shopify.png", "liquid.png", "calendly.png"],
    image: "tenmiles0.jpg",
    liveUrl: "https://tenmilesagency.com",
  },
  {
    id: 0,
    title: "Electric Power Solutions",
    category: "Web Application",
    fullDesc: `Electric Power Solutions Website is a modern, interactive platform showcasing the company’s\u0020
    services and projects. Each service has a dedicated page with a dashboard-style layout highlighting key metrics.
     The portfolio section features a modern gallery of projects,
      and clicking on a project opens a detailed page with comprehensive information and visuals.\u0020
      The website’s contemporary
     design reflects the company’s brand while providing an engaging and informative experience for visitors.`,
    stack: ["react.png", "motion.svg"],
    image: "eps00.jpg",
    liveUrl: "https://electric-power-solution.com/",
  },
  {
    id: 2,
    title: "Almourachah",
    category: "full-stack Web Application",
    fullDesc: ` This website is a platform for Lebanese municipal election
                candidates, providing essential program information, candidate
                registration, and appointment booking. It includes a full admin
                panel to manage candidate data, automate email notifications for
                registrations and appointment updates, and control the calendar
                by enabling or disabling dates. After sessions, admins can
                unlock exclusive content for candidates and publish blogs easily
                for public access. Built with React for the frontend, it
                utilizes Vercel Functions for backend operations and PostgreSQL
                for data storage. The system ensures automated email
                communication, secure candidate management, dynamic scheduling,
                and seamless content updates.`,
    stack: [
      "react.png",
      "nodejs.svg",
      "vercel5.png",
      "railway.png",
      "postgres.png",
    ],
    image: "mourachah00.png",
    liveUrl: "https://almourachah.org/",
  },
  {
    id: 21,
    title: "Mo Hamza Courses",
    category: "Shopify Courses",
    fullDesc: `Built a complete Shopify-based learning and services platform with a focus on creating a seamless customer journey from registration and course access to service booking and purchase management.

The project involved advanced Shopify customization and local theme development using Shopify CLI, creating a modern user experience beyond the limitations of the default editor. Integrated Tevello for online course delivery and configured service booking workflows by connecting Calendly directly into the store experience, allowing users to schedule services, select available dates, and receive automated confirmations.

Implemented advanced automation workflows using Shopify tools and apps, including customer communication, email sequences, booking reminders, abandoned checkout recovery, subscriber marketing campaigns, and personalized customer interactions. The entire ecosystem was structured to connect the storefront, courses, services, and automation systems into a smooth and scalable eCommerce experience.`,
    stack: ["shopify.png", "liquid.png", "calendly.png", "tevello.png"],
    image: "mh.jpg",
    liveUrl: "https://mohamza.me/",
  },
  {
    id: 3,
    title: "E-Learning Platform",
    category: "Full-Stack Web Application",
    fullDesc: `This platform is a comprehensive online learning system, designed to provide users with a seamless and engaging educational experience. Users can browse available courses, view detailed course pages with all relevant information, and register for courses while optionally adding additional services, leading to secure Stripe payments. After payment, users see a clean success page showing payment details, or a failed page if the payment doesn’t go through, and an automated email is sent summarizing the transaction.
The platform includes an online assessment feature, allowing users to see their scores before and after taking a course. Each course is structured into multiple parts with an advanced tracking system: users must complete each section in sequence before unlocking the next, ensuring efficient and realistic learning progress. Upon completion, certificates are automatically generated with the user’s name and completion date, and are downloadable for convenience. Users can also purchase additional services at any time.
A personal dashboard provides users with an overview of their enrolled courses, progress tracking, and payment history. The platform also features an advanced admin panel where administrators can manage users, view recent registrations and payments, and create new courses by uploading videos, PDFs, and other resources easily.
The system is built with PHP, MySQL, JavaScript, and integrates Stripe for secure payment processing.`,
    stack: ["javascript.png", "php.png", "mysql.png", "stripe.svg"],
    image: "courses.png",
    liveUrl: "https://courses.micheldaccache.com",
  },
  {
    id: 4,
    title: "Hrajel Heritage",
    category: "Frontend Web Application",
    fullDesc: `Informative website for Hrajel Heritage, built with React.js,
                Tailwind and Framer Motion to showcase the rich Lebanese heritage in a modern,
                interactive way. Features include modals and accordions
                presenting Hrajel’s traditions, historical sites, notable
                people, and more. Includes a full-page history section, mission
                & values, a gallery page for photography highlights, and a
                dynamic projects page with advanced filtering and detailed
                project pages (with galleries and rich information).`,
    stack: ["react.png", "tailwind.png", "motion.svg"],
    image: "hrajel00.png",
    liveUrl: "https://hhd-lb.org",
  },
  {
    id: 6,
    title: "Bermuda Store",
    category: "full-stack Web Application",
    fullDesc: ` This website is a digital store where users can create accounts,
                place orders for various products, track their order status, and
                maintain a balance for purchases. It includes a full admin panel
                for managing orders, products, users, and payments. Built with
                React for the frontend and Node.js with Express for the backend,
                it integrates an API provider for product listings while also
                supporting manually created items stored in MySQL database. User
                authentication is securely handled with JWT tokens, and order
                statuses are managed in real time. The system ensures smooth
                transactions and complete admin control over sales and users.
                The frontend and backend are hosted on a VPS with full control, the database is on a separate MySQL server, and Cloudinary is used for image storage and management.`,
    stack: [
      "react.png",
      "nodejs.svg",
      "express.png",
      "mysql.png",
      "jwt.png",
      "cloudinary.svg",
    ],
    image: "bermuda.png",
    liveUrl: "https://bermuda-top-up.com/",
  },
  {
    id: 7,
    title: "Archiart",
    category: "Full-Stack Web Application",
    fullDesc: `Full-stack website built for Archiart, a Lebanese
                printing services company. The platform reflects the brand’s
                strong identity, featuring an elegant services showcase and a
                dynamic portfolio with modern filtering. A powerful admin
                dashboard allows admins to create, edit, and delete portfolio
                projects. Built with Supabase for
                authentication, database, and backend services.`,
    stack: ["javascript.png", "supabase.png"],
    image: "archiart-hero.jpg",
    liveUrl: "https://archiart.com.lb/",
  },
  {
    id: 26,
    title: "RnH Solutions",
    category: "Corporate Website",
    fullDesc: `I designed the website for RnH Solutions, a company that integrates security, communication, and building systems. The company’s navy and blue branding carries through the site, with clear typography and product photography that make its services easy to explore.

Each of the five solution pages has its own accent color and icon, from green for communications to orange for parking and entrance systems. A consistent layout helps clients compare options, while a simple photo gallery lets them browse completed installations and see the company’s work in context.`,
    stack: ["html.png", "css.png", "javascript.png"],
    image: "rnh-hero.jpg",
    liveUrl: "https://rnh-solutions.com/",
  },
  {
    id: 27,
    title: "The Philosophy Project",
    category: "Customized Shopify",
    fullDesc: `I customized The Philosophy Project’s Shopify store to give each jewelry collection its own visual identity. Full-width video, editorial photography, and close-ups of individual pieces set the mood for each collection, while consistent serif typography and understated navigation tie the store together.

I used Shopify CLI and Liquid to build custom sections that pair the stories behind the jewelry with pieces customers can shop directly. Shoppers can filter and sort collections, explore product galleries, choose available options, and complete their purchase through Shopify Checkout.`,
    stack: ["shopify.png", "liquid.png"],
    image: "thephilosophyproject-img.png",
    liveUrl: "https://thephilosophyproject.co/",
  },
  {
    id: 9,
    title: "AMPC-Agency",
    category: "Frontend Web Application",
    fullDesc: `AMPC Agency Website is a modern, informative platform designed to showcase the agency’s services,
     values, and expertise. The website presents key information
     in a clean and visually engaging layout, reflecting AMPC’s brand identity while providing visitors with a clear
      understanding of the agency’s offerings and approach.`,
    stack: ["javascript.png", "php.png", "html.png", "css.png"],
    image: "ampc00.jpg",
    liveUrl: "https://ampc-comms.com/",
  },
  {
    id: 10,
    title: "Analytics Expertise",
    category: "full-stack Web Application",
    fullDesc: `I developed the Analytics Expertise website and a client contract registration workflow using JavaScript, PHP, and MySQL.
Sales representatives enter client details and requested services through an online form. Clients can review the contract, digitally sign it, and confirm it online. Approved contracts are stored in the database, where administrators can manage and track client details, services, and signatures.
The website also presents the company’s departments and services, publishes news, and lets visitors browse and register for training courses. Carousels, image displays, and modals support navigation and content presentation.`,
    stack: ["javascript.png", "bootstrap.png", "php.png", "mysql.png"],
    image: "analytics00.jpg",
    liveUrl: "https://Analytics-expertise.com/",
  },

  {
    id: 11,
    title: "Ultrass Sagesse",
    category: "Informative Website",
    fullDesc: ` I developed the official website for Ultras Sagesse, the
                Lebanese basketball fan group for the Sagesse team. This site is
                a comprehensive hub for fans, featuring upcoming match dates,
                updates, photos, a history section that celebrates the team's
                legacy, and a merchandise section where fans can browse and
                purchase team-related products. Additionally, I implemented a
                secure contact form with email confirmation, allowing fans to
                message the admin directly while ensuring user safety and
                authenticity.`,
    stack: ["javascript.png", "bootstrap.png", "php.png", "mysql.png"],
    image: "sagesse00.jpg",
    liveUrl: "https://ultras-sagesse.com/",
  },
  {
    id: 12,
    title: "Alsafa Chicken",
    category: "Digital QR Menu",
    fullDesc: `The Alsafa Chicken QR Menu is a clean and modern digital menu website that showcases the restaurant’s
     menu along with essential information such as address, social media links, and contact details.
      Visitors can easily access the menu by scanning a QR code, providing a seamless and convenient experience.
       The website is designed for clarity and ease of use,
     reflecting the restaurant’s brand while offering an interactive, user-friendly interface.`,
    stack: ["javascript.png", "html.png", "css.png"],
    image: "alsafa00.jpg",
    liveUrl: "https://alsafachicken.com/",
  },
  {
    id: 13,
    title: "Health Corner",
    category: "Informative Website",
    fullDesc: `The Health Corner website is an informative platform that presents the company’s services, values,
     and key information in a clear and accessible manner. Designed with a modern and user-friendly layout,
      it allows visitors to quickly understand the company’s offerings and mission,\u0020
    while reflecting the brand’s identity in a professional and engaging way.`,
    stack: ["javascript.png", "html.png", "css.png"],
    image: "health00.jpg",
    liveUrl: "https://healthcorner.com.lb/",
  },
  {
    id: 14,
    title: "Employee Management System",
    category: "Full-Stack Web Application",
    fullDesc: ` It’s built with robust authentication mechanisms, allowing
                secure login as an admin or employee using tokens and JWT. To
                ensure privacy and safety, the system also incorporates password
                hashing techniques, further enhancing the security of user data.
                The system is connected to a MySQL database on the server side.
                It allows adding, retrieving, and deleting information from the
                database seamlessly. The system also has the capability to
                create email users and reset passwords. The platform features
                separate login pages for admins and employees. Admins have the
                ability to create new users and employees, edit information,
                delete, and search for employees using information from the
                database. A modern dashboard displays various information from
                the database, such as salaries, employee categories, and more.
                The technologies used in this project include React on the
                client side, Node.js with the Express framework on the server
                side, and MySQL for the backend.`,
    stack: ["react.png", "nodejs.svg", "express.png", "jwt.png", "mysql.png"],
    image: "ems.png",
    liveUrl: "",
  },
  {
    id: 15,
    title: "Netflix clone",
    category: "Full-Stack Web Application",
    fullDesc: `This project is a Single Page Application (SPA) Netflix clone built using React and Firebase.
     It features comprehensive user authentication through Firebase Authentication, allowing users to sign up, sign in,
      and select a Netflix plan. The application integrates a movie API to display an up-to-date catalog of movies and shows.
       Users can add movies to a personalized favorites list,
        which is securely saved in Firebase Firestore and can be accessed or modified at any time.
         The platform also allows users to remove favorites, update their account information, and customize their profile, including changing their avatar.
     React form validation is implemented to ensure data integrity and enhance the overall user experience.`,
    stack: ["react.png", "firebase.png", "nodejs.svg", "chakra.png"],
    image: "netflix.jpg",
    liveUrl: "https://netflix-react-9af7f.web.app/",
  },
  {
    id: 17,
    title: "Social Platform",
    category: "Full-Stack Social Platform",
    fullDesc: `The application features a robust authentication system that enables users to register and log in securely using Firebase Authentication, ensuring the security and integrity of user data. It includes protected routes so that only authenticated users can access specific areas of the application. Firebase Firestore, a real-time NoSQL database, is leveraged for efficient data storage and retrieval, enabling the creation of user accounts and seamless login for existing users.
In addition, the application provides social interaction features that allow users to create posts, comment on existing users’ posts, and like posts.
 Each post displays the total number of likes and comments in real time, giving users immediate feedback on engagement.
  Users can view individual user profiles to see their posts and comments,
   as well as update their personal information, including changing their profile picture. Firestore’s real-time capabilities ensure that posts, comments,
 likes, and engagement counts are updated instantly across all active clients, enhancing the overall interactivity of the application.
The application is styled using Chakra UI, a simple, modular, and accessible component library.`,
    stack: ["react.png", "firebase.png", "nodejs.svg", "chakra.png"],
    image: "social.png",
    liveUrl: " https://react-social-media-c4fc7.web.app",
  },

  {
    id: 19,
    title: "News Homepage",
    category: "Frontend Page",
    fullDesc: `Streamlined News Hub: Simple, Appealing Design for Seamless
                Reading Across Devices!`,
    stack: ["javascript.png", "html.png", "css.png"],
    image: "news.jpg",
    liveUrl: "https://ahmadabbani.github.io/news-homepage-main/",
  },
  {
    id: 20,
    title: "Loopstudios Landing Page",
    category: "Frontend Page",
    fullDesc: `Dive into LoopStudios, a Simple, Appealing Design for Seamless
                Reading Across Devices!`,
    stack: ["javascript.png", "html.png", "css.png"],
    image: "loopstudio.jpg",
    liveUrl: "https://ahmadabbani.github.io/loop-studios-landing-page/",
  },
];
