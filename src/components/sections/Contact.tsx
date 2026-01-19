import { Mail, Phone, MapPin, Linkedin, Send } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';

export default function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: personalInfo.location,
      href: null,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/lamonlyles',
      href: personalInfo.linkedin,
    },
  ];

  return (
    <section id="contact" className="section-padding bg-slate-50">
      <div className="section-container">
        <SectionHeading
          title="Get in Touch"
          subtitle="Ready to connect about IT opportunities"
        />

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="grid md:grid-cols-2">
              {/* Contact Info Side */}
              <div className="bg-gradient-to-br from-primary-500 to-primary-600 text-white p-8 md:p-10">
                <h3 className="text-2xl font-heading font-bold mb-4">
                  Let's Connect
                </h3>
                <p className="text-primary-100 mb-8">
                  I'm actively seeking entry-level IT positions and would love to hear about opportunities
                  that match my skills in IT support, cloud fundamentals, and systems operations.
                </p>

                <div className="space-y-6">
                  {contactMethods.map((method) => (
                    <div key={method.label} className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                        <method.icon size={20} className="text-accent-400" />
                      </div>
                      <div>
                        <p className="text-sm text-primary-200">{method.label}</p>
                        {method.href ? (
                          <a
                            href={method.href}
                            target={method.href.startsWith('http') ? '_blank' : undefined}
                            rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="text-white hover:text-accent-300 transition-colors"
                          >
                            {method.value}
                          </a>
                        ) : (
                          <span className="text-white">{method.value}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Side */}
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="w-8 h-8 text-accent-600" />
                  </div>

                  <h3 className="text-xl font-heading font-semibold text-slate-900 mb-4">
                    Ready to Connect?
                  </h3>

                  <p className="text-slate-600 mb-8">
                    The best way to reach me is via email. I typically respond within 24 hours
                    and am always happy to discuss potential opportunities.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      href={`mailto:${personalInfo.email}?subject=IT%20Position%20Inquiry`}
                      variant="primary"
                      size="lg"
                    >
                      <Mail size={20} className="mr-2" />
                      Send Email
                    </Button>
                    <Button
                      href={personalInfo.linkedin}
                      variant="outline"
                      size="lg"
                      external
                    >
                      <Linkedin size={20} className="mr-2" />
                      Connect
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Note */}
          <p className="text-center text-sm text-slate-500 mt-8">
            Open to opportunities in the Washington D.C. metro area and remote positions.
          </p>
        </div>
      </div>
    </section>
  );
}
