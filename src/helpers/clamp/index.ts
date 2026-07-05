export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

type ClampIntToStepOptions = {
  value: number;
  min: number;
  max: number;
  step: number;
  mode?: 'floor' | 'ceil' | 'round';
};

export function clampIntToStep({
  value, min, max, mode, step,
}: ClampIntToStepOptions) {
  let v = value;

  if (!Number.isInteger(v)) {
    v = Math.round(v);
  }
  if (!Number.isInteger(min) || !Number.isInteger(max) || !Number.isInteger(step)) {
    throw new Error('All parameters must be integers');
  }
  if (step <= 0) {
    throw new Error('step must be > 0');
  }
  if (min > max) {
    throw new Error('min cannot be greater than max');
  }

  const clamped = Math.min(Math.max(v, min), max);

  const offset = clamped - min;
  const steps = offset / step;

  let snappedSteps;

  switch (mode) {
    case 'floor':
      snappedSteps = Math.floor(steps);
      break;

    case 'ceil':
      snappedSteps = Math.ceil(steps);
      break;

    default:
      snappedSteps = Math.round(steps);
  }

  const snapped = min + snappedSteps * step;

  return Math.min(max, Math.max(min, snapped));
}
