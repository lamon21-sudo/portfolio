import type { Certification } from '../../types';
import { Award, ExternalLink } from 'lucide-react';
import Card from './Card';

interface CertificationCardProps {
  certification: Certification;
}

export default function CertificationCard({ certification }: CertificationCardProps) {
  return (
    <Card className="flex items-start gap-4">
      <div className="flex-shrink-0 w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center">
        <Award className="w-6 h-6 text-accent-600" />
      </div>

      <div className="flex-grow">
        <h3 className="text-lg font-heading font-semibold text-slate-900 mb-1">
          {certification.name}
        </h3>

        <p className="text-sm text-slate-600 mb-2">
          Issued by {certification.issuer}
          {certification.date && <span className="text-slate-400"> · {certification.date}</span>}
        </p>

        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span className="font-medium">Credential ID:</span>
          <code className="bg-slate-100 px-2 py-0.5 rounded text-xs">
            {certification.credentialId}
          </code>
        </div>

        {certification.issuer === 'Microsoft' && (
          <a
            href="https://learn.microsoft.com/en-us/users/me/credentials"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-accent-600 hover:text-accent-700 mt-3 transition-colors"
          >
            Verify Credential
            <ExternalLink size={14} />
          </a>
        )}

        {certification.issuer === 'CompTIA' && (
          <a
            href="https://www.certmetrics.com/comptia/public/verification.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-accent-600 hover:text-accent-700 mt-3 transition-colors"
          >
            Verify Credential
            <ExternalLink size={14} />
          </a>
        )}
      </div>
    </Card>
  );
}
