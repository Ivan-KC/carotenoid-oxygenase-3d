import "../../styles/carotene-simulation/carotene-slider.css";

interface CaroteneSliderProps {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  translations: {
    progress: string;
    outside: string;
    activeSite: string;
  };
}

function CaroteneSlider({
  value,
  onChange,
  disabled = false,
  translations: t,
}: CaroteneSliderProps) {
  return (
    <div className={`carotene-slider${disabled ? " is-disabled" : ""}`}>
      <div className="carotene-slider-heading">
        <label htmlFor="carotene-progress">
          {t.progress}
        </label>

        <strong>{value}%</strong>
      </div>

      <input
        id="carotene-progress"
        type="range"
        min="0"
        max="100"
        step="1"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-valuetext={`${value}%`}
      />

      <div className="carotene-slider-labels">
        <span>{t.outside}</span>
        <span>{t.activeSite}</span>
      </div>
    </div>
  );
}

export default CaroteneSlider;