# Freelance Bidding Platform (Mini Fiverr Clone)

## Project Overview
A service-based freelance job bidding platform where clients can post projects and freelancers can bid on them. Users can communicate, track progress, and manage contracts. Optional Stripe integration allows mock payments.

## Tools & Technologies
- **Frontend:** React.js  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB  
- **Authentication:** JWT / Local storage for token management  
- **Optional Payment Integration:** Stripe Test API  

## Features
- **User Roles:** Client and Freelancer  
- **Project Posting:** Clients can create and manage projects  
- **Bidding System:** Freelancers can place bids on projects  
- **Messaging & Contracts:** Chat between client and freelancer, accept/reject contracts  
- **Job Tracking:** Update project status and approve completion  
- **Payment Simulation:** Stripe test mode for payments (optional)  

## Setup Instructions

Backend:
```bash
cd backend
npm install
npm start

Frontend:
cd client
npm install
npm start