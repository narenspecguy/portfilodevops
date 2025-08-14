import { ExternalLink } from "lucide-react";

interface Project {
  id: number;
  category: string;
  title: string;
  period: string;
  description: string;
  technologies: string[];
  achievement: string;
  achievementColor: string;
}

const projects: Project[] = [
  {
    id: 1,
    category: "DEVOPS",
    title: "Automated CI/CD Pipeline for Web Application",
    period: "Jan 2025",
    description: "Developed fault-tolerant web app infrastructure using AWS EC2, IAM roles, and Elastic Beanstalk. Implemented Jenkins pipelines with AWS CodePipeline for automated deployments.",
    technologies: ["AWS", "Jenkins", "EC2", "CloudWatch"],
    achievement: "90% faster deployment",
    achievementColor: "text-green-600"
  },
  {
    id: 2,
    category: "ML + DEVOPS",
    title: "OCR for Ancient Tamil Inscriptions",
    period: "Jan - Mar 2024",
    description: "Deep learning-based OCR pipeline hosted on AWS S3 with EC2 for model inference. Published research showcasing DevOps integration in ML workflows.",
    technologies: ["Python", "AWS S3", "EC2", "Deep Learning"],
    achievement: "82% accuracy achieved",
    achievementColor: "text-blue-600"
  },
  {
    id: 3,
    category: "TESTING",
    title: "Hotel Booking Platform Testing",
    period: "Aug - Sep 2024",
    description: "End-to-end testing suite with 50+ test scenarios covering UI, business logic, and backend validations. Implemented automated testing workflows.",
    technologies: ["Selenium", "Git", "Agile", "JUnit"],
    achievement: "30% bug detection improvement",
    achievementColor: "text-purple-600"
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 section-fade">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="text-projects-title">Featured Projects</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto" data-testid="text-projects-description">
            A showcase of my work in DevOps automation, cloud infrastructure, and software development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="project-card bg-white p-6 shadow-md"
              data-testid={`card-project-${project.id}`}
            >
              <div className="mb-4">
                <span 
                  className="inline-block bg-gray-100 text-gray-800 text-xs px-2 py-1 font-medium mb-2"
                  data-testid={`text-project-category-${project.id}`}
                >
                  {project.category}
                </span>
                <h3 
                  className="text-xl font-semibold mb-2" 
                  data-testid={`text-project-title-${project.id}`}
                >
                  {project.title}
                </h3>
                <p 
                  className="text-gray-600 text-sm mb-4" 
                  data-testid={`text-project-period-${project.id}`}
                >
                  {project.period}
                </p>
              </div>
              <p 
                className="text-gray-600 mb-4 leading-relaxed" 
                data-testid={`text-project-description-${project.id}`}
              >
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, index) => (
                  <span 
                    key={index}
                    className="text-xs bg-gray-100 text-gray-700 px-2 py-1"
                    data-testid={`text-project-tech-${project.id}-${index}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <span 
                  className={`text-sm font-medium ${project.achievementColor}`}
                  data-testid={`text-project-achievement-${project.id}`}
                >
                  {project.achievement}
                </span>
                <button 
                  className="text-black hover:text-gray-600 transition-colors"
                  data-testid={`button-project-link-${project.id}`}
                >
                  <ExternalLink className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
