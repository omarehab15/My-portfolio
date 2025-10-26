import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileText, Award, Briefcase, BookOpen, Layers, User, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Portfolio() {
  const projects = [
    { title: "Self-Parking Car [Graduation Project]", desc: "autonomous parking system with STM32.", link: "https://github.com/omarehab15/Graduation_Project.git" },
    { title: "Regression Models", desc: "Developed ML models to predict diabetes using patient data as part of the DEPI Generative AI Track.", link: "#projects" },
    { title: "E-Commerce Data Analysis", desc: "Analyzed e-commerce data to uncover sales trends and customer insights through RFM segmentation and KPI visualization.", link: "https://github.com/omarehab15/AI-Data_Science/tree/eeed7d916f1ab4a7a070e080cae82372b774f74c/Data_Science/Tasks/E-commerce_Dataset_Analysis" },
    { title: "Sales Data Analysis", desc: "Developed a Python-based data analysis project that generates and explores synthetic sales data for a fictional company. The project uses Pandas and NumPy for data generation and manipulation, and Matplotlib with Seaborn for data visualization", link: "https://github.com/omarehab15/AI-Data_Science/tree/eeed7d916f1ab4a7a070e080cae82372b774f74c/Data_Science/Tasks/Sales%20Data%20Analysis" },
    { title: "Web Scraping Project", desc: "Developed a web scraping tool to extract structured data from dynamic websites using Python, BeautifulSoup, and Requests (with Selenium for JavaScript-rendered pages).", link: "https://github.com/omarehab15/AI-Data_Science/tree/eeed7d916f1ab4a7a070e080cae82372b774f74c/Data_Science/Tasks/WebScrabing_project" },
     { title: "N8N WhatsApp Chatbot", desc: "Built an AI-integrated chatbot that connects with WhatsApp to automate client communication and task management.", link: "#projects" },
   
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-slate-950 text-slate-100">
      {/* Cover with Floating Buttons */}
      <section
        className="relative min-h-screen bg-cover bg-center flex items-end justify-center"
        style={{ backgroundImage: "url('/Cover.png')" }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-12 flex gap-4"
        >
          <Button onClick={() => scrollToSection("#projects")}>
            View Projects
          </Button>
          <a href="/OMAR_EHAB_CV.pdf" target="_blank" rel="noopener noreferrer">
            <Button variant="secondary" className="flex items-center gap-2">
              <FileText size={18}/> Resume
            </Button>
          </a>
        </motion.div>
      </section>

      {/* About */}
<motion.section
  id="about"
  variants={fadeInUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className="py-16 px-8 max-w-5xl mx-auto"
>
  <h2 className="text-3xl font-bold mb-6 text-blue-400 flex items-center gap-2">
    <User /> About Me
  </h2>

  <Card className="bg-slate-800/60 border border-blue-500/30 shadow-lg rounded-2xl">
    <CardContent className="flex flex-col md:flex-row items-center md:items-start gap-8 p-8">
      
      {/* الصورة ناحية الشمال */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        whileHover={{ scale: 1.8 }} // ← التكبير عند hover
        className="transition-transform duration-300 ease-in-out"
      >
        <img
          src="/My_Image.jpg" // ← حط صورتك هنا
          alt="Omar Ehab"
          className="w-60 h-60 rounded-full object-cover border-2 border-blue-500 shadow-lg"
        />
      </motion.div>

      {/* النص ناحية اليمين */}
      <motion.p
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="text-slate-200 leading-relaxed text-justify md:text-left md:w-3/4"
      >
        I am Omar, an AI Engineer specializing in Machine Learning, Deep
        Learning, and Generative AI. My background in Mechatronics and
        Embedded Systems enables me to bridge hardware and AI software
        solutions. I thrive on building practical, production-ready models
        and tools that deliver measurable impact.
      </motion.p>
    </CardContent>
  </Card>
</motion.section>



      {/* Education */}
      <motion.section id="education" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="py-16 px-8 bg-slate-900 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-blue-400 flex items-center gap-2"><BookOpen/> Education</h2>
        <ul className="list-disc pl-6 space-y-2 text-slate-200">
          <li>B.Sc. in Mechatronics Engineering – Embedded Systems Track</li>
          <li>Machine Learning Specialization (Coursera – Andrew Ng)</li>
          <li>Deep Learning Specialization (Coursera – Andrew Ng)</li>
          <li>Generative AI Scholarship – Digital Egypt Pioneers</li>
        </ul>
      </motion.section>

      {/* Skills */}
      <motion.section id="skills" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }} className="py-16 px-8 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-blue-400 flex items-center gap-2"><Layers/> Skills</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {['Python', 'TensorFlow & PyTorch', 'SQL & Data Analysis', 'NLP & Transformers', 'Computer Vision', 'LLMs' , 'N8N' ].map((skill, i) => (
            <motion.div whileHover={{ scale: 1.05 }} key={i}>
              <Card className="bg-slate-800 border border-blue-700">
                <CardContent className="text-center text-blue-100">{skill}</CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Work Experience */}
      <motion.section id="experience" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="py-16 px-8 bg-slate-900 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-blue-400 flex items-center gap-2"><Briefcase/> Work Experience</h2>
        <ul className="list-disc pl-6 space-y-2 text-slate-200">
          <li>AI Engineer (Fastpro for programming and technology (Startup)) – 3 months: Developed ML features end-to-end and collaborated with product team.</li>
          <li>AI Internship [] – RAG, Chatbots, Model Evaluation, Data Pipelines.</li>
        </ul>
      </motion.section>

      {/* Services */}
      <motion.section id="services" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }} className="py-16 px-8 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-blue-400 flex items-center gap-2"><Star/> Services</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {["ML/GenAI Solutions", "Data Pipelines", "RAG & Chatbots", "Data analysis" , "N8N Workflows"].map((service, i) => (
            <motion.div whileHover={{ scale: 1.03 }} key={i}>
              <Card className="bg-slate-800 border border-blue-700">
                <CardContent>
                  <h3 className="text-xl font-semibold text-blue-300 mb-2">{service}</h3>
                  <p className="text-slate-200">{service === "ML/GenAI Solutions" ? "Custom machine learning and generative AI solutions from idea to deployment." : service === "Data Pipelines" ? "Clean, scalable pipelines for data ingestion, processing, and analysis." : "Build smart assistants with retrieval-augmented generation and evaluation loops."}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Projects */}
      <motion.section id="projects" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }} className="py-16 px-8 bg-slate-900 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-blue-400">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div whileHover={{ scale: 1.02 }} key={i}>
              <Card className="bg-slate-800 border border-blue-700 hover:border-blue-400 transition">
                <CardContent>
                  <h3 className="text-xl font-semibold text-blue-300">{p.title}</h3>
                  <p className="text-slate-200 mt-2">{p.desc}</p>
                  <a href={p.link} className="text-blue-400 hover:underline mt-4 inline-block">View Project →</a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Achievements */}
      <motion.section id="achievements" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }} className="py-16 px-8 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-blue-400 flex items-center gap-2"><Award/> Achievements</h2>
        <ul className="list-disc pl-6 space-y-2 text-slate-200">
          <li>completed Huawei-NTI AI Training Program (2024)</li>
          <li>Completed multiple Kaggle ML/DL projects with high leaderboard ranks</li>
          <li>Presented Self-Parking System at Graduation Expo</li>
        </ul>
      </motion.section>

      {/* Testimonials */}
      <motion.section id="testimonials" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }} className="py-16 px-8 bg-slate-900 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-blue-400">Testimonials</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {["“Not available yet” — Product Lead", "“Not Available yet” — CTO"].map((quote, i) => (
            <motion.div whileHover={{ scale: 1.02 }} key={i}>
              <Card className="bg-slate-800 border border-blue-700">
                <CardContent>
                  <p className="italic text-slate-200">{quote.split("—")[0]}</p>
                  <p className="text-slate-400 mt-2">— {quote.split("—")[1]}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Contact */}
      <motion.section id="contact" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }} className="py-16 px-8 text-center">
        <h2 className="text-3xl font-bold mb-6 text-blue-400">Get in Touch</h2>
        <p className="text-slate-200 mb-6">Open to freelance, internships, and full-time opportunities.</p>
        <div className="flex justify-center gap-6">
          <motion.a whileHover={{ scale: 1.2 }} href="https://github.com/omarehab15" target="_blank" rel="noopener noreferrer"><Github className="text-blue-400 hover:text-blue-200"/></motion.a>
          <motion.a whileHover={{ scale: 1.2 }} href="https://linkedin.com/in/omar-ehab-eid" target="_blank" rel="noopener noreferrer"><Linkedin className="text-blue-400 hover:text-blue-200"/></motion.a>
          <motion.a whileHover={{ scale: 1.2 }} href="mailto:ehab63047@gmail.com"><Mail className="text-blue-400 hover:text-blue-200"/></motion.a>
        </div>
      </motion.section>

      <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-800">
        © {new Date().getFullYear()} Omar Ehab. Built with React & Tailwind.
      </footer>
    </div>
  );
}
