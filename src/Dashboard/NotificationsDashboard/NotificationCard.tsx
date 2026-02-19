import React from "react";
import TinyCheckbox from "./TinyCheckbox";

type Channel = "whatsapp" | "sms";
type CardKind = "orderReceive" | "orderDispatch";

export type CardState = {
  enabled: boolean;
  sendToCustomer: boolean;
  sendToStoreOwner: boolean;
};

export type CardModel = {
  id: string;
  channel: Channel;
  kind: CardKind;
  title: string;
  subtitle: string;
  iconActive: string;
  iconInactive: string;
};

function cx(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

export default function NotificationCard(props: {
  model: CardModel;
  value: CardState;
  onChange: (next: CardState) => void;
}) {
  const { model, value, onChange } = props;
  const rightIcon = value.enabled ? model.iconActive : model.iconInactive;

  return (
    <div
      className={cx(
        "relative w-full h-[227px] overflow-hidden",
        "rounded-[30px]",
        "border-[1.4px] border-[rgba(56,56,56,1)]",
        "bg-black font-['Poppins']"
      )}
    >
      {/* Top Gradient Area */}
      <div
        className="absolute top-0 left-0 w-full h-[94px] 
        bg-[radial-gradient(35.88%_69.2%_at_50%_5.65%,rgba(255,255,255,0.3)_0%,rgba(0,3,28,0)_100%)]"
      />

      <div className="relative px-[20px] pt-[20px]">
        {/* Title + Main Checkbox */}
        <div className="flex items-start gap-[10px]">
          <TinyCheckbox
            ariaLabel={`${model.title} enable`}
            checked={value.enabled}
            onChange={(v) => {
              if (v) {
                onChange({ ...value, enabled: v });
              } else {
                onChange({
                  ...value,
                  enabled: false,
                  sendToCustomer: false,
                  sendToStoreOwner: false,
                });
              }
            }}
            className="w-[18px] h-[18px] border border-[rgba(96,96,96,1)] mt-1"
          />

          <div className="text-[28px] font-[500] leading-[100%] text-white">
            {model.title}
          </div>
        </div>

        {/* Subtitle */}
        <div className="mt-[12px] text-[16px] font-[500] leading-[100%] text-[rgba(196,196,196,1)] whitespace-pre-line">
          {model.subtitle}
        </div>

        {/* Bottom Options */}
        <div className="mt-[18px] grid gap-[12px]">
          <div className="flex items-center gap-[10px]">
            <TinyCheckbox
              ariaLabel={`${model.title} send to customer`}
              checked={value.sendToCustomer}
              onChange={(v) => onChange({ ...value, sendToCustomer: v })}
              disabled={!value.enabled}
              className="w-[18px] h-[18px] border border-[rgba(96,96,96,1)]"
            />
            <span className="text-[16px] font-[500] leading-[100%] text-[rgba(196,196,196,1)]">
              Send to Customer
            </span>
          </div>

          <div className="flex items-center gap-[10px]">
            <TinyCheckbox
              ariaLabel={`${model.title} send to store owner`}
              checked={value.sendToStoreOwner}
              onChange={(v) => onChange({ ...value, sendToStoreOwner: v })}
              disabled={!value.enabled}
              className="w-[18px] h-[18px] border border-[rgba(96,96,96,1)]"
            />
            <span className="text-[16px] font-[500] leading-[100%] text-[rgba(196,196,196,1)]">
              Send to Store Owner
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Right Icon */}
      <img
        className="absolute right-[20px] bottom-[18px] w-[34px] h-[34px] cursor-pointer"
        onClick={() => {
          if (value.enabled) {
            onChange({
              ...value,
              enabled: false,
              sendToCustomer: false,
              sendToStoreOwner: false,
            });
          } else {
            onChange({ ...value, enabled: true });
          }
        }}
        src={rightIcon}
        alt=""
      />
    </div>
  );
}
