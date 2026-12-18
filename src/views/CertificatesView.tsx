import React, { useState } from 'react';
import { Award, Download, Eye, Info, ShieldCheck, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { DemoCertificate } from '../types';

function drawAndDownloadCertificate(cert: DemoCertificate, recipientName: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1130;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Deep Navy Background
  const bgGrad = ctx.createLinearGradient(0, 0, 1600, 1130);
  bgGrad.addColorStop(0, '#060B19');
  bgGrad.addColorStop(0.5, '#0B132B');
  bgGrad.addColorStop(1, '#081024');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1600, 1130);

  // Subtle ambient radial highlights
  const leftGlow = ctx.createRadialGradient(240, 200, 10, 240, 200, 520);
  leftGlow.addColorStop(0, 'rgba(124, 58, 237, 0.22)');
  leftGlow.addColorStop(1, 'rgba(124, 58, 237, 0)');
  ctx.fillStyle = leftGlow;
  ctx.fillRect(0, 0, 1600, 1130);

  const rightGlow = ctx.createRadialGradient(1360, 920, 10, 1360, 920, 520);
  rightGlow.addColorStop(0, 'rgba(6, 182, 212, 0.2)');
  rightGlow.addColorStop(1, 'rgba(6, 182, 212, 0)');
  ctx.fillStyle = rightGlow;
  ctx.fillRect(0, 0, 1600, 1130);

  // Outer gradient border
  const borderGrad = ctx.createLinearGradient(60, 60, 1540, 1070);
  borderGrad.addColorStop(0, '#7C3AED');
  borderGrad.addColorStop(1, '#06B6D4');
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 4;
  ctx.strokeRect(56, 56, 1488, 1018);

  // Inner hairline border
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(76, 76, 1448, 978);

  // Brand Header
  ctx.fillStyle = '#67E8F9';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SKILLSPHERE · VERIFIED DEMO CREDENTIAL', 130, 165);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 46px "Outfit", sans-serif';
  ctx.fillText('Certificate of Skill Completion', 130, 235);

  // Divider line
  ctx.fillStyle = borderGrad;
  ctx.fillRect(130, 268, 220, 4);

  // Recipient Intro
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('This demo credential certifies that', 130, 360);

  // Student Name
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 68px "Outfit", sans-serif';
  ctx.fillText(recipientName, 130, 448);

  // Track details
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '400 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('has successfully completed all required curriculum modules and project evaluations for', 130, 520);

  ctx.fillStyle = '#67E8F9';
  ctx.font = '700 38px "Outfit", sans-serif';
  ctx.fillText(cert.title, 130, 585);

  // Validated skills line
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Core Competencies: ${cert.skillsValidated.join('  ·  ')}`, 130, 650);

  // Metadata Columns
  ctx.fillStyle = '#64748B';
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('CREDENTIAL ID', 130, 810);
  ctx.fillText('ISSUED DATE', 520, 810);
  ctx.fillText('STUDY HOURS', 860, 810);
  ctx.fillText('ASSESSMENT', 1180, 810);

  ctx.fillStyle = '#F8FAFC';
  ctx.font = '600 24px "JetBrains Mono", monospace';
  ctx.fillText(cert.credentialCode, 130, 850);
  ctx.fillText(cert.issuedDate, 520, 850);
  ctx.fillText(`${cert.hoursCompleted} Hours`, 860, 850);
  ctx.fillText(cert.grade, 1180, 850);

  // Footer signature line
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(130, 955);
  ctx.lineTo(520, 955);
  ctx.stroke();

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(cert.issuer, 130, 990);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Demo Certificate generated via SkillSphere Platform', 1010, 990);

  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `SkillSphere-Demo-Certificate-${cert.courseId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 'image/png');
}

export const CertificatesView: React.FC = () => {
  const { certificates, profile, navigate } = usePlatform();
  const [previewCert, setPreviewCert] = useState<DemoCertificate | null>(
    certificates[0] ?? null
  );
  const [downloadNote, setDownloadNote] = useState<string | null>(null);

  const handleDownload = (cert: DemoCertificate) => {
    drawAndDownloadCertificate(cert, profile.fullName);
    setDownloadNote(`Downloaded PNG demo certificate for ${cert.title}`);
    window.setTimeout(() => setDownloadNote(null), 3500);
  };

  return (
    <div className="view-enter mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-800/80 pb-8">
        <p className="text-sm font-medium text-cyan-300">Credentials & Recognition</p>
        <h1 className="headline-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Student Certificate Gallery
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Preview your earned SkillSphere demo credentials personalized with your student profile name, or download high-resolution PNG certificates for portfolio mockups.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-cyan-500/30 bg-cyan-950/25 p-4 text-sm text-cyan-100">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
            <p>
              <strong className="font-semibold text-white">Demo Certificates:</strong> Complete 100% of any skill track’s modules to automatically unlock a new demo certificate in this gallery.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="text-xs font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200 shrink-0"
          >
            Edit Recipient Name in Dashboard
          </button>
        </div>
      </div>

      {downloadNote && (
        <div
          role="status"
          className="mt-6 rounded-xl border border-emerald-500/40 bg-emerald-950/30 px-4 py-3 text-sm text-emerald-200"
        >
          {downloadNote}
        </div>
      )}

      {/* Gallery + Live Preview */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Certificate Cards List */}
        <div className="space-y-4 lg:col-span-5">
          <h2 className="font-display text-lg font-bold text-white">
            Available Demo Certificates ({certificates.length})
          </h2>

          {certificates.map((cert) => {
            const isSelected = previewCert?.id === cert.id;
            return (
              <article
                key={cert.id}
                className={`rounded-xl border p-5 transition-colors ${
                  isSelected
                    ? 'border-cyan-400/60 bg-[#0D1A34]'
                    : 'border-slate-800 bg-[#0B1226] hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-cyan-300">
                      Demo Certificate · {cert.hoursCompleted} Hours
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-slate-400">
                      {cert.credentialCode} · Issued {cert.issuedDate}
                    </p>
                  </div>
                  <Award className="h-5 w-5 shrink-0 text-violet-400" />
                </div>

                <p className="mt-3 text-xs text-slate-400">
                  Validated: {cert.skillsValidated.join(' · ')}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-3.5">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700 transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Preview</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload(cert)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90 transition-opacity"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download PNG</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* High-Fidelity Live Certificate Preview */}
        <div className="lg:col-span-7">
          {previewCert ? (
            <div className="sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-lg font-bold text-white">
                  Live Credential Preview
                </h2>
                <button
                  type="button"
                  onClick={() => handleDownload(previewCert)}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                >
                  <Download className="h-4 w-4" />
                  <span>Download High-Res PNG</span>
                </button>
              </div>

              <div className="relative overflow-hidden rounded-2xl border-2 border-cyan-500/40 bg-gradient-to-br from-[#070D1E] via-[#0E1735] to-[#091229] p-6 sm:p-10 shadow-2xl">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl"
                />

                <div className="relative z-10 border border-slate-700/60 p-6 sm:p-8 rounded-xl">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-cyan-300">
                        SkillSphere · Verified Demo Credential
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                        Certificate of Skill Completion
                      </h3>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-500/10">
                      <ShieldCheck className="h-6 w-6 text-cyan-300" />
                    </div>
                  </div>

                  <div className="mt-4 h-1 w-28 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />

                  <p className="mt-8 text-sm text-slate-400">
                    This demo credential certifies that
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {profile.fullName}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {profile.university} · {profile.major}
                  </p>

                  <p className="mt-6 text-sm leading-relaxed text-slate-300">
                    has successfully completed all curriculum modules, practical evaluations, and portfolio deliverables for
                  </p>
                  <p className="mt-2 font-display text-xl font-bold text-cyan-300 sm:text-2xl">
                    {previewCert.title}
                  </p>

                  <p className="mt-4 text-xs text-slate-400">
                    Validated Skills: {previewCert.skillsValidated.join(' · ')}
                  </p>

                  <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-800 pt-5 text-xs sm:grid-cols-4">
                    <div>
                      <dt className="text-slate-500">Credential ID</dt>
                      <dd className="mt-1 font-mono font-semibold text-slate-100">
                        {previewCert.credentialCode}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Issued Date</dt>
                      <dd className="mt-1 font-semibold text-slate-100">
                        {previewCert.issuedDate}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Study Hours</dt>
                      <dd className="mt-1 font-mono font-semibold text-slate-100 tabular-nums">
                        {previewCert.hoursCompleted}h
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Assessment</dt>
                      <dd className="mt-1 font-semibold text-cyan-300">
                        {previewCert.grade}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-slate-800/80 pt-5 text-xs">
                    <div>
                      <p className="font-semibold text-white">{previewCert.issuer}</p>
                      <p className="text-slate-400">Academic & Career Readiness Board</p>
                    </div>
                    <p className="text-slate-500">Demo Certificate · SkillSphere</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-800 bg-[#0B1226] p-10 text-center">
              <X className="mx-auto h-6 w-6 text-slate-500" />
              <p className="mt-2 text-sm text-slate-400">Select a certificate to preview.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
