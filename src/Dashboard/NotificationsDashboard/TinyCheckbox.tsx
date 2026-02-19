import React from "react";

type TinyCheckboxProps = {
  checked: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
  ariaLabel: string;
  className?: string;
};

function cx(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

export default function TinyCheckbox(props: TinyCheckboxProps) {
  const { checked, onChange, disabled, ariaLabel, className } = props;

  return (
    <label
      className={cx(
        "inline-flex items-center",
        disabled ? "opacity-55 cursor-not-allowed" : "cursor-pointer",
        className
      )}
    >
      <input
        aria-label={ariaLabel}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only peer"
      />
      <span
        className={cx(
          "relative inline-block w-[14px] h-[14px] rounded-[3px]",
          "border-[1.6px] border-[rgba(255,255,255,0.25)] bg-[rgba(255,255,255,0.03)]",
          "peer-checked:border-[rgba(34,255,231,0.75)] peer-checked:bg-[rgba(34,255,231,0.10)]",
          "after:content-[''] after:absolute after:left-[3px] after:top-[1px]",
          "after:w-[6px] after:h-[9px] after:border-r-2 after:border-b-2 after:border-[rgba(34,255,231,0.95)]",
          "after:rotate-[40deg] after:opacity-0 peer-checked:after:opacity-100",
          className
        )}
      />
    </label>
  );
}
