import { Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-500 text-white py-12">
      <div className="section-container">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Name and Title */}
          <div>
            <h3 className="text-xl font-heading font-bold mb-2">{personalInfo.name}</h3>
            <p className="text-primary-100 text-sm">
              Business Information Systems Student
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-primary-200">
              Quick Links
            </h4>
            <div className="flex flex-col space-y-2">
              <a href="#about" className="text-primary-100 hover:text-white transition-colors text-sm">
                About
              </a>
              <a href="#projects" className="text-primary-100 hover:text-white transition-colors text-sm">
                Projects
              </a>
              <a href="#experience" className="text-primary-100 hover:text-white transition-colors text-sm">
                Experience
              </a>
              <a href="#contact" className="text-primary-100 hover:text-white transition-colors text-sm">
                Contact
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-primary-200">
              Contact
            </h4>
            <div className="flex flex-col space-y-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-primary-100 hover:text-white transition-colors text-sm"
              >
                <Mail size={16} />
                {personalInfo.email}
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-2 text-primary-100 hover:text-white transition-colors text-sm"
              >
                <Phone size={16} />
                {personalInfo.phone}
              </a>
              <span className="flex items-center gap-2 text-primary-100 text-sm">
                <MapPin size={16} />
                {personalInfo.location}
              </span>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary-100 hover:text-white transition-colors text-sm"
              >
                <Linkedin size={16} />
                LinkedIn Profile
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-primary-400 text-center">
          <p className="text-primary-200 text-sm">
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
