export default function AboutSection() {
  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="section-fade">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-about-title">About Me</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed" data-testid="text-about-summary">
              Results-driven DevOps Engineer with hands-on experience in automating infrastructure, managing cloud deployments, and optimizing CI/CD pipelines using AWS, Jenkins, and Git.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed" data-testid="text-about-details">
              Proven track record of reducing deployment times by up to 90% and improving system reliability. Strong foundation in Infrastructure as Code (IaC), scripting, and cloud-native development practices.
            </p>
            
            {/* Education & Certifications */}
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2" data-testid="text-education-heading">Education</h3>
                <p className="text-gray-600" data-testid="text-education-degree">B.Tech – Information Technology</p>
                <p className="text-gray-600" data-testid="text-education-institution">Panimalar Engineering College, Chennai | CGPA: 8.76</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-lg mb-2" data-testid="text-certifications-heading">Recent Certifications</h3>
                <ul className="space-y-1 text-gray-600">
                  <li data-testid="text-certification-aws">• DevOps & Cloud Specialization with AWS – S4Carlisle LMS (2025)</li>
                  <li data-testid="text-certification-sdet">• Software Development Engineer in Test (SDET) – QSpiders (2024)</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="section-fade">
            <div className="bg-white p-8 shadow-lg">
              <h3 className="text-xl font-semibold mb-6" data-testid="text-stats-title">Quick Stats</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600" data-testid="text-stat-deployment-label">Deployment Time Reduction</span>
                  <span className="font-bold text-2xl" data-testid="text-stat-deployment-value">90%</span>
                </div>
                <div className="w-full bg-gray-100 h-2">
                  <div className="bg-black h-2" style={{ width: '90%' }}></div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600" data-testid="text-stat-aws-label">AWS Services Expertise</span>
                  <span className="font-bold text-2xl" data-testid="text-stat-aws-value">10+</span>
                </div>
                <div className="w-full bg-gray-100 h-2">
                  <div className="bg-black h-2" style={{ width: '85%' }}></div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600" data-testid="text-stat-projects-label">Projects Completed</span>
                  <span className="font-bold text-2xl" data-testid="text-stat-projects-value">3+</span>
                </div>
                <div className="w-full bg-gray-100 h-2">
                  <div className="bg-black h-2" style={{ width: '75%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
