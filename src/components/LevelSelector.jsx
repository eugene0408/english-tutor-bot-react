import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, GraduationCap } from 'lucide-react';

export function LevelSelector({ level, levels, onChange, disabled = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleSelect = (nextLevel) => {
    setIsOpen(false);
    if (nextLevel !== level) {
      onChange(nextLevel);
    }
  };

  return (
    <section className="level-card" aria-label="English proficiency level">
      <div className="level-card-info">
        <GraduationCap className="level-icon" size={24} strokeWidth={2.2} />
        <span className="level-label">Your Level</span>
      </div>

      <div className="level-dropdown" ref={dropdownRef}>
        <button
          type="button"
          className={`level-trigger ${isOpen ? 'is-open' : ''}`}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label={`Selected English level ${level}`}
          disabled={disabled}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="level-trigger-value">{level}</span>
          <ChevronDown
            size={16}
            strokeWidth={2.4}
            className={`level-chevron ${isOpen ? 'is-rotated' : ''}`}
          />
        </button>

        {isOpen && (
          <ul
            className="level-menu"
            role="listbox"
            aria-label="Select English level"
          >
            {levels.map((option) => {
              const isSelected = option === level;
              return (
                <li key={option} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    className={`level-option ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => handleSelect(option)}
                  >
                    <span>{option}</span>
                    {isSelected && <Check size={15} strokeWidth={2.6} />}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
