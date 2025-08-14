export default function HeroSection() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center section-fade">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6" data-testid="text-hero-title">
          DevOps Engineer &<br />
          <span className="text-gray-600">Cloud Architect</span>
        </h1>
        <p className="text-xl sm:text-2xl text-gray-600 font-light mb-8 max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-description">
          Automating infrastructure, optimizing CI/CD pipelines, and building scalable cloud solutions with AWS and modern DevOps practices.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#projects" 
            className="bg-black text-white px-8 py-3 font-medium hover:bg-gray-800 transition-colors"
            onClick={(e) => handleSmoothScroll(e, '#projects')}
            data-testid="button-view-projects"
          >
            View Projects
          </a>
          <a 
            href="#contact" 
            className="border border-black px-8 py-3 font-medium hover:bg-black hover:text-white transition-all"
            onClick={(e) => handleSmoothScroll(e, '#contact')}
            data-testid="button-get-in-touch"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
