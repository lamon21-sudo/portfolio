import { certifications } from '../../data/certifications';
import SectionHeading from '../ui/SectionHeading';
import CertificationCard from '../ui/CertificationCard';

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding bg-slate-50">
      <div className="section-container">
        <SectionHeading
          title="Certifications"
          subtitle="Industry-recognized credentials validating technical expertise"
        />

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert) => (
            <CertificationCard key={cert.credentialId} certification={cert} />
          ))}
        </div>
      </div>
    </section>
  );
}
