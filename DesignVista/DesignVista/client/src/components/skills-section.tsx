interface SkillCategory {
  title: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Cloud Platforms",
    skills: ["AWS EC2", "AWS S3", "AWS IAM", "CloudFormation", "Elastic Beanstalk", "Lambda"]
  },
  {
    title: "DevOps Tools",
    skills: ["Jenkins", "GitHub Actions", "GitLab CI", "Docker", "Terraform", "Kubernetes"]
  },
  {
    title: "Programming",
    skills: ["Java", "Python", "Bash", "Git", "Linux"]
  },
  {
    title: "Monitoring & Testing",
    skills: ["CloudWatch", "ELK Stack", "Selenium", "JUnit", "Performance Testing"]
  }
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 section-fade">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="text-skills-title">Skills & Technologies</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto" data-testid="text-skills-description">
            A comprehensive toolkit for modern DevOps and cloud infrastructure development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="section-fade">
              <h3 
                className="text-lg font-semibold mb-4" 
                data-testid={`text-skill-category-${categoryIndex}`}
              >
                {category.title}
              </h3>
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className="skill-tag bg-white px-4 py-2 shadow-sm cursor-pointer"
                    data-testid={`text-skill-${categoryIndex}-${skillIndex}`}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
