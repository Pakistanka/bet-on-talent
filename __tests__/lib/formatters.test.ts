import { formatDate, formatTime, formatDateTime, formatPrematchDateTime } from '@/lib/formatters';

describe('formatDate', () => {
  it('should format Unix timestamp to readable date', () => {
    const timestamp = 1470484800; // Aug 6, 2016
    const result = formatDate(timestamp);
    expect(result).toMatch(/Aug/);
    expect(result).toMatch(/6/);
    expect(result).toMatch(/2016/);
  });
});

describe('formatTime', () => {
  it('should format Unix timestamp to time string', () => {
    const timestamp = 1470484800;
    const result = formatTime(timestamp);
    expect(result).toMatch(/\d{2}:\d{2}/);
  });
});

describe('formatDateTime', () => {
  it('should format Unix timestamp to full date and time', () => {
    const timestamp = 1470484800;
    const result = formatDateTime(timestamp);
    expect(result).toContain('Aug');
    expect(result).toContain('2016');
    expect(result).toMatch(/\d{2}:\d{2}/);
  });
});

describe('formatPrematchDateTime', () => {
  it('should format as AUG 6TH 14:00 style', () => {
    const timestamp = 1470484800; // Aug 6, 2016 12:00 UTC
    const result = formatPrematchDateTime(timestamp);
    expect(result).toMatch(/^[A-Z]{3}\s\d{1,2}(ST|ND|RD|TH)\s\d{2}:\d{2}$/);
    expect(result).toContain('TH');
  });
});
