export default function StepNavigation({ step, next, back, isLast }) {
  return (
    <div>
      {step > 1 && <button type="button" onClick={back}>Back</button>}
      <button type="button" onClick={next}>
        {isLast ? 'Submit' : 'Next'}
      </button>
    </div>
  );
}
