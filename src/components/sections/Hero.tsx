import { Mail, Linkedin, MapPin } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import Button from '../ui/Button';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative section-container py-20 md:py-28 lg:py-32">
        <div className="max-w-3xl">
          {/* Location Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <MapPin size={16} className="text-accent-400" />
            <span className="text-sm font-medium">{personalInfo.location}</span>
          </div>

          {/* Name */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4 animate-fade-in">
            {personalInfo.name}
          </h1>

          {/* Title */}
          <p className="text-xl md:text-2xl text-primary-100 font-medium mb-6">
            {personalInfo.title}
          </p>

          {/* Summary */}
          <p className="text-lg text-primary-100 leading-relaxed mb-8 max-w-2xl">
            {personalInfo.summary}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-8">
            <Button
              href="#contact"
              variant="secondary"
              size="lg"
            >
              <Mail size={20} className="mr-2" />
              Get in Touch
            </Button>
            <Button
              href={personalInfo.linkedin}
              variant="outline"
              size="lg"
              external
              className="border-white text-white hover:bg-white hover:text-primary-500"
            >
              <Linkedin size={20} className="mr-2" />
              LinkedIn
            </Button>
          </div>

          {/* Quick Contact Info */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-primary-200">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail size={16} />
              {personalInfo.email}
            </a>
            <a
              href={`tel:${personalInfo.phone}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              {personalInfo.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#F8FAFC"/>
        </svg>
      </div>
    </section>
  );
}
