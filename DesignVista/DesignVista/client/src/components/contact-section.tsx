import { Mail, Phone, Github } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="section-fade">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-contact-title">Let's Work Together</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed" data-testid="text-contact-description">
            Ready to contribute to scalable, secure, and automated infrastructure solutions. Open to DevOps roles and exciting challenges.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Email */}
            <div className="text-center">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2" data-testid="text-contact-email-label">Email</h3>
              <a 
                href="mailto:narendrababudhinakarank@gmail.com" 
                className="text-gray-600 hover:text-black transition-colors"
                data-testid="link-contact-email"
              >
                narendrababudhinakarank@gmail.com
              </a>
            </div>
            
            {/* Phone */}
            <div className="text-center">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2" data-testid="text-contact-phone-label">Phone</h3>
              <a 
                href="tel:+917550328695" 
                className="text-gray-600 hover:text-black transition-colors"
                data-testid="link-contact-phone"
              >
                +91 75503 28695
              </a>
            </div>
            
            {/* GitHub */}
            <div className="text-center">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center mx-auto mb-4">
                <Github className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2" data-testid="text-contact-github-label">GitHub</h3>
              <a 
                href="https://github.com/narenspecguy" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-black transition-colors"
                data-testid="link-contact-github"
              >
                narenspecguy
              </a>
            </div>
          </div>
          
          <div className="border-t border-gray-100 pt-8">
            <p className="text-gray-600 mb-4" data-testid="text-contact-location">
              Veppoor Melvisharam Post, Walaja Taluk, Ranipet District - 632509
            </p>
            <p className="text-sm text-gray-500" data-testid="text-contact-availability">
              Willing to relocate • Open to remote opportunities • Available for immediate start
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
