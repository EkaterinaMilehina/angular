import { DurationPipe } from './duration.pipe';

describe('DurationPipe', () => {
  let pipe: DurationPipe;

  beforeEach(() => {
    pipe = new DurationPipe();
  });

  it('should create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should return "0 минут" for null or undefined', () => {
    expect(pipe.transform(null)).toBe('0 минут');
    expect(pipe.transform(undefined)).toBe('0 минут');
  });

  it('should return "0 минут" for 0', () => {
    expect(pipe.transform(0)).toBe('0 минут');
  });

  it('should return "0 минут" for negative numbers', () => {
    expect(pipe.transform(-10)).toBe('0 минут');
  });

  it('should return minutes only for values less than 60', () => {
    expect(pipe.transform(1)).toBe('1 минута');
    expect(pipe.transform(2)).toBe('2 минуты');
    expect(pipe.transform(5)).toBe('5 минут');
    expect(pipe.transform(21)).toBe('21 минута');
    expect(pipe.transform(22)).toBe('22 минуты');
    expect(pipe.transform(25)).toBe('25 минут');
  });

  it('should return hours and minutes for values >= 60', () => {
    expect(pipe.transform(60)).toBe('1 час');
    expect(pipe.transform(61)).toBe('1 час 1 минута');
    expect(pipe.transform(65)).toBe('1 час 5 минут');
    expect(pipe.transform(90)).toBe('1 час 30 минут');
    expect(pipe.transform(120)).toBe('2 часа');
    expect(pipe.transform(125)).toBe('2 часа 5 минут');
    expect(pipe.transform(150)).toBe('2 часа 30 минут');
  });

  it('should handle plural forms correctly', () => {
    expect(pipe.transform(1)).toBe('1 минута');
    expect(pipe.transform(2)).toBe('2 минуты');
    expect(pipe.transform(5)).toBe('5 минут');
    expect(pipe.transform(11)).toBe('11 минут');
    expect(pipe.transform(21)).toBe('21 минута');
    expect(pipe.transform(22)).toBe('22 минуты');
    expect(pipe.transform(25)).toBe('25 минут');
    
    expect(pipe.transform(60)).toBe('1 час');
    expect(pipe.transform(120)).toBe('2 часа');
    expect(pipe.transform(300)).toBe('5 часов');
    expect(pipe.transform(121)).toBe('2 часа 1 минута');
    expect(pipe.transform(122)).toBe('2 часа 2 минуты');
    expect(pipe.transform(125)).toBe('2 часа 5 минут');
  });
});

