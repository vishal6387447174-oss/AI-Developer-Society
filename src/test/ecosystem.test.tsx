import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { EcosystemProvider } from '@/context/EcosystemContext';
import { certificateService } from '@/services/ecosystemService';
import { sanitizeText, sanitizeUrl } from '@/utils/cn';
import { ProjectsPage } from '@/pages/Projects/ProjectsPage';
import { VerifyCertificatePage } from '@/pages/VerifyCertificate/VerifyCertificatePage';
import { NotFoundPage } from '@/pages/NotFound/NotFoundPage';
import { RegisterPage } from '@/pages/Auth/RegisterPage';

const renderWithProviders = (ui: React.ReactElement) =>
  render(
    <EcosystemProvider>
      <MemoryRouter>{ui}</MemoryRouter>
    </EcosystemProvider>
  );

describe('ADS Digital Ecosystem — Core Frontend Tests', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('verifies valid demo certificates case-insensitively and rejects unknown IDs', () => {
    const valid = certificateService.verifyByCode('ads-2026-nh-0042');
    expect(valid).toBeDefined();
    expect(valid?.status).toBe('Valid');
    expect(valid?.recipientName).toContain('Aarav Sharma');

    const invalid = certificateService.verifyByCode('ADS-INVALID-9999');
    expect(invalid).toBeUndefined();
  });

  it('sanitizes unsafe script characters and non-HTTP URLs', () => {
    expect(sanitizeText('<script>alert(1)</script>Hello')).toBe('scriptalert(1)/scriptHello');
    expect(sanitizeUrl('javascript:alert(1)')).toBe('');
    expect(sanitizeUrl('https://github.com/ads')).toBe('https://github.com/ads');
  });

  it('renders only approved/published projects in the public Project Showcase', () => {
    renderWithProviders(<ProjectsPage />);
    expect(screen.getByText(/ScholarMind/i)).toBeInTheDocument();
    expect(screen.queryByText(/DevMesh — Semantic Hackathon Squad Matcher/i)).not.toBeInTheDocument();
  });

  it('validates certificate lookup UI for both valid and unknown IDs', () => {
    renderWithProviders(<VerifyCertificatePage />);
    expect(screen.getByText(/Status: Valid Demo Credential/i)).toBeInTheDocument();

    const input = screen.getByLabelText(/Certificate Verification ID/i);
    fireEvent.change(input, { target: { value: 'UNKNOWN-123' } });
    fireEvent.submit(input.closest('form')!);

    expect(screen.getByText(/Invalid or Unknown Certificate ID/i)).toBeInTheDocument();
  });

  it('renders the custom 404 NotFoundPage with navigation actions', () => {
    renderWithProviders(<NotFoundPage />);
    expect(screen.getByText(/Coordinates Not Found/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Return Home/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Open Quick Jump/i })).toBeInTheDocument();
  });

  it('public student registration does not expose admin role selection', () => {
    renderWithProviders(<RegisterPage />);
    expect(screen.getByText(/Student Account Registration/i)).toBeInTheDocument();
    expect(screen.queryByText(/Super Admin/i)).not.toBeInTheDocument();
  });
});
