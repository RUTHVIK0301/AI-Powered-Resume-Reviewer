# 📄 AI-Powered Resume Reviewer 🚀
A full-stack web application that allows users to upload resumes and instantly receive **AI-powered feedback**.  
Built with **Next.js (React), Supabase, and Gemini API**, this project helps job seekers improve resumes for **clarity, grammar, skills alignment, and industry relevance**.  

---

## ✨ Features  
🔑 **User Authentication** – Secure registration and login with Supabase Auth  
📂 **Resume Upload** – Upload PDF/DOCX securely with Supabase Storage  
🤖 **AI-Powered Resume Analysis** – Gemini API checks:  
- Structure & formatting  
- Skills & keyword alignment  
- Grammar & readability  
- Industry-specific improvements  
📊 **Interactive Dashboard** – Displays feedback with highlighted areas to improve  
📥 **Downloadable PDF Report** – Export AI feedback as a report  

---

## 🛠️ Tech Stack  
- **Frontend**: Next.js (React) + Tailwind CSS  
- **Backend**: Supabase (Auth + Storage)  
- **AI Integration**: Gemini API (NLP resume analysis)  
- **Deployment**: Vercel (Frontend) + Supabase Cloud  

---

## ⚙️ Setup and Installation  

### 1. Clone the repository  
```bash
git clone https://github.com/your-username/resume-reviewer.git
cd resume-reviewer
```

### 2. Install dependencies  
```bash
npm install
```

### 3. Configure environment variables  
Create a `.env.local` file in the root folder:  
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_gemini_api_key
```

### 4. Run the development server  
```bash
npm run dev
```
The app will be available at 👉 **http://localhost:3000**

---

## 📂 Project Structure  
```
resume-reviewer/
│── frontend/              # Next.js frontend
│   ├── components/        # UI components
│   ├── pages/             # Application pages
│   └── styles/            # Tailwind CSS styles
│
│── backend/               # Supabase functions / API setup
│
│── public/                # Static assets
│── README.md              # Documentation
│── package.json           # Dependencies
└── .env.local             # Environment variables
```

---

## 🌐 Future Frontend Integration  
Although this project already has a frontend, future improvements can include:  

- 🖥️ **Enhanced UI/UX** with animations and drag-drop file upload  
- 📱 **Mobile App Integration** with React Native or Flutter  
- 🔗 **Third-Party Integrations** for LinkedIn or job boards  

---

## 🤝 Contributing  
Contributions are welcome! Feel free to open issues or submit PRs for fixes, improvements, or new features.  

---

## 👨‍💻 Author  
**RUTHVIK CHILUKA**  
