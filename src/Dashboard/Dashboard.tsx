import React, { useMemo, useState } from "react";

// ✅ Assets (update paths if your filenames differ)
import NetSightLogo from "../assets/NetSight-logo.svg";
import ProfileLogo from "../assets/Profile_logo.svg";
import HeroIcon1 from "../assets/ChatGPT Image Feb 13, 2026, 04_48_44 PM.png";
import ShopifyIcon from "../assets/shopify.svg";
import WhatsAppIcon from "../assets/WhatsApp.svg";
import SMSIcon from "../assets/SMS_Icon.svg";

import DeliveryActive from "../assets/delivery-Active.svg";
import DeliveryInactive from "../assets/delivery-Inactive.svg";

import OrderReceiveActive from "../assets/Order-receivedactive-active.svg";
import OrderReceiveInactive from "../assets/Order-received-Inactive.svg";

import "@fontsource/poppins/600.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/700.css";

type Channel = "whatsapp" | "sms";
type CardKind = "orderReceive" | "orderDispatch";

type CardState = {
  enabled: boolean; // top checkbox
  sendToCustomer: boolean;
  sendToStoreOwner: boolean;
};

type CardModel = {
  id: string;
  channel: Channel;
  kind: CardKind;
  title: string;
  subtitle: string;
  iconActive: string;
  iconInactive: string;
};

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

function TinyCheckbox(props: TinyCheckboxProps) {
  const { checked, onChange, disabled, ariaLabel, className } = props;

  return (
    <label
      className={cx(
        "inline-flex items-center",
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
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
          "relative inline-block w-[16px] h-[16px] rounded-[4px]",
          "border border-[rgba(255,255,255,0.25)] bg-[rgba(255,255,255,0.03)]",
          "peer-checked:border-[rgba(34,255,231,0.85)] peer-checked:bg-[rgba(34,255,231,0.12)]",
          "transition-all duration-200",
          "after:content-[''] after:absolute after:left-[4px] after:top-[2px]",
          "after:w-[6px] after:h-[9px] after:border-r-2 after:border-b-2 after:border-[rgba(34,255,231,0.95)]",
          "after:rotate-[40deg] after:opacity-0 peer-checked:after:opacity-100",
          className
        )}
      />
    </label>
  );
}

function BadgePill({
  children,
  active,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-3 py-1 text-[12px] font-[600]",
        "border",
        active
          ? "border-[rgba(34,255,231,0.35)] bg-[rgba(34,255,231,0.12)] text-[rgba(220,255,251,1)]"
          : "border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.04)] text-[rgba(255,255,255,0.72)]"
      )}
      style={{ fontFamily: "Poppins" }}
    >
      {children}
    </span>
  );
}

function NotificationCard(props: {
  model: CardModel;
  value: CardState;
  onChange: (next: CardState) => void;
}) {
  const { model, value, onChange } = props;
  const rightIcon = value.enabled ? model.iconActive : model.iconInactive;

  return (
    <div
      className={cx(
        "relative w-full overflow-hidden",
        "rounded-[28px]",
        "border border-[rgba(255,255,255,0.10)]",
        "bg-[linear-gradient(180deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0.02)_60%,rgba(0,0,0,0.0)_100%)]",
        "backdrop-blur-[10px]",
        "shadow-[0_18px_60px_rgba(0,0,0,0.45)]",
        "transition-transform duration-200",
        "hover:-translate-y-[2px]"
      )}
      style={{ fontFamily: "Poppins" }}
    >
      {/* Glow */}
      <div
        className={cx(
          "absolute -top-[120px] left-1/2 -translate-x-1/2",
          "w-[420px] h-[220px] rounded-full blur-[40px]",
          value.enabled ? "bg-[rgba(34,255,231,0.14)]" : "bg-[rgba(255,255,255,0.06)]"
        )}
      />

      {/* Header */}
      <div className="relative px-[18px] pt-[18px] pb-[14px]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-[10px]">
            <TinyCheckbox
              ariaLabel={`${model.title} enable`}
              checked={value.enabled}
              onChange={(v) => {
                if (v) onChange({ ...value, enabled: true });
                else
                  onChange({
                    enabled: false,
                    sendToCustomer: false,
                    sendToStoreOwner: false,
                  });
              }}
              className="mt-[6px]"
            />

            <div>
              <div className="flex items-center gap-2">
                <div className="text-[20px] font-[700] leading-[1.1] text-white">
                  {model.title}
                </div>
                <BadgePill active={value.enabled}>
                  {model.channel === "whatsapp" ? "WhatsApp" : "SMS"}
                </BadgePill>
              </div>

              <div className="mt-2 text-[13px] font-[500] leading-[1.35] text-[rgba(255,255,255,0.70)] whitespace-pre-line">
                {model.subtitle}
              </div>
            </div>
          </div>

          {/* Toggle icon button */}
          <button
            type="button"
            onClick={() => {
              if (value.enabled) {
                onChange({
                  enabled: false,
                  sendToCustomer: false,
                  sendToStoreOwner: false,
                });
              } else {
                onChange({
                  ...value,
                  enabled: true,
                });
              }
            }}
            className={cx(
              "shrink-0 w-[44px] h-[44px] rounded-full grid place-items-center",
              "border border-[rgba(255,255,255,0.12)]",
              "bg-[rgba(0,0,0,0.25)]",
              "hover:bg-[rgba(255,255,255,0.06)] transition-colors"
            )}
            aria-label={`${model.title} toggle`}
          >
            <img className="w-[22px] h-[22px] opacity-95" src={rightIcon} alt="" />
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px w-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.14),transparent)]" />

      {/* Options */}
      <div className="relative px-[18px] py-[14px]">
        <div className="grid gap-[10px]">
          <label
            className={cx(
              "flex items-center justify-between gap-3",
              "rounded-[16px] px-[12px] py-[10px]",
              "border border-[rgba(255,255,255,0.10)]",
              "bg-[rgba(0,0,0,0.20)]",
              value.enabled ? "opacity-100" : "opacity-55"
            )}
          >
            <div className="flex items-center gap-[10px]">
              <TinyCheckbox
                ariaLabel={`${model.title} send to customer`}
                checked={value.sendToCustomer}
                onChange={(v) => onChange({ ...value, sendToCustomer: v })}
                disabled={!value.enabled}
              />
              <span className="text-[14px] font-[600] text-[rgba(255,255,255,0.85)]">
                Send to Customer
              </span>
            </div>
            <span className="text-[12px] font-[600] text-[rgba(255,255,255,0.55)]">
              Recommended
            </span>
          </label>

          <label
            className={cx(
              "flex items-center justify-between gap-3",
              "rounded-[16px] px-[12px] py-[10px]",
              "border border-[rgba(255,255,255,0.10)]",
              "bg-[rgba(0,0,0,0.20)]",
              value.enabled ? "opacity-100" : "opacity-55"
            )}
          >
            <div className="flex items-center gap-[10px]">
              <TinyCheckbox
                ariaLabel={`${model.title} send to store owner`}
                checked={value.sendToStoreOwner}
                onChange={(v) => onChange({ ...value, sendToStoreOwner: v })}
                disabled={!value.enabled}
              />
              <span className="text-[14px] font-[600] text-[rgba(255,255,255,0.85)]">
                Send to Store Owner
              </span>
            </div>
            <span className="text-[12px] font-[600] text-[rgba(255,255,255,0.55)]">
              Optional
            </span>
          </label>
        </div>

        {/* Tiny hint */}
        <div className="mt-3 text-[12px] font-[500] text-[rgba(255,255,255,0.55)]">
          Tip: Disable the card to turn off both notifications instantly.
        </div>
      </div>
    </div>
  );
}

const NotificationsDashboard = () => {
  // ✅ Base card configs
  const baseCards: Omit<CardModel, "id">[] = useMemo(
    () => [
      {
        channel: "whatsapp",
        kind: "orderReceive",
        title: "Order Received",
        subtitle: "We received your order.\nOrder ID: 124569",
        iconActive: OrderReceiveActive,
        iconInactive: OrderReceiveInactive,
      },
      {
        channel: "whatsapp",
        kind: "orderDispatch",
        title: "Order Dispatched",
        subtitle: "Your order is on the way.\nOrder ID: 124569",
        iconActive: DeliveryActive,
        iconInactive: DeliveryInactive,
      },
      {
        channel: "sms",
        kind: "orderReceive",
        title: "Order Received",
        subtitle: "We received your order.\nOrder ID: 124569",
        iconActive: OrderReceiveActive,
        iconInactive: OrderReceiveInactive,
      },
      {
        channel: "sms",
        kind: "orderDispatch",
        title: "Order Dispatched",
        subtitle: "Your order is on the way.\nOrder ID: 124569",
        iconActive: DeliveryActive,
        iconInactive: DeliveryInactive,
      },
    ],
    []
  );

  // ✅ 2 rows (unique ids)
  const topRow: CardModel[] = useMemo(
    () => baseCards.map((b) => ({ ...b, id: `row1-${b.channel}-${b.kind}` })),
    [baseCards]
  );
  const bottomRow: CardModel[] = useMemo(
    () => baseCards.map((b) => ({ ...b, id: `row2-${b.channel}-${b.kind}` })),
    [baseCards]
  );

  // ✅ Default states
  const [cardState, setCardState] = useState<Record<string, CardState>>({
    "row1-whatsapp-orderReceive": { enabled: true, sendToCustomer: true, sendToStoreOwner: true },
    "row1-whatsapp-orderDispatch": { enabled: true, sendToCustomer: true, sendToStoreOwner: true },
    "row1-sms-orderReceive": { enabled: false, sendToCustomer: false, sendToStoreOwner: false },
    "row1-sms-orderDispatch": { enabled: false, sendToCustomer: false, sendToStoreOwner: false },

    "row2-whatsapp-orderReceive": { enabled: true, sendToCustomer: true, sendToStoreOwner: true },
    "row2-whatsapp-orderDispatch": { enabled: true, sendToCustomer: true, sendToStoreOwner: true },
    "row2-sms-orderReceive": { enabled: false, sendToCustomer: false, sendToStoreOwner: false },
    "row2-sms-orderDispatch": { enabled: false, sendToCustomer: false, sendToStoreOwner: false },
  });

  const [activeTab, setActiveTab] = useState<Channel>("whatsapp");

  const setOne = (id: string, next: CardState) =>
    setCardState((prev) => ({ ...prev, [id]: next }));

  // ✅ Filter rows by tab (this makes tab actually “do something”)
  const visibleTop = useMemo(() => topRow.filter((c) => c.channel === activeTab), [topRow, activeTab]);
  const visibleBottom = useMemo(
    () => bottomRow.filter((c) => c.channel === activeTab),
    [bottomRow, activeTab]
  );

  return (
    <div className="min-h-screen bg-[#050606] text-[#f4f6f6] font-sans">
      {/* Background glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-[-120px] top-[-120px] w-[360px] h-[360px] rounded-full bg-[rgba(34,255,231,0.10)] blur-[80px]" />
        <div className="absolute right-[-140px] bottom-[-140px] w-[420px] h-[420px] rounded-full bg-[rgba(255,255,255,0.06)] blur-[90px]" />
      </div>

      {/* HERO WRAP */}
      <div
        className={cx(
          "relative z-10",
          "mx-[24px] mt-[22px] max-[520px]:mx-[12px]",
          "rounded-[44px] max-[520px]:rounded-[28px]",
          "overflow-hidden",
          "shadow-[0_30px_90px_rgba(0,0,0,0.60)]",
          "border border-[rgba(255,255,255,0.08)]",
          "bg-[radial-gradient(1000px_520px_at_65%_20%,rgba(34,255,231,0.12),transparent_60%),linear-gradient(180deg,rgba(22,26,26,0.96),rgba(8,10,10,0.96))]"
        )}
      >
        {/* TOP BAR */}
        <header className="flex items-center justify-between px-[26px] py-[18px] max-[520px]:px-[14px] max-[520px]:py-[14px]">
          <div className="flex items-center cursor-pointer">
            <img className="h-[56px] w-auto block" src={NetSightLogo} alt="NetSight" />
          </div>

          <div className="flex items-center gap-[12px]">
            <div className="hidden min-[820px]:flex items-center gap-[10px] text-[rgba(255,255,255,0.92)]">
              <span style={{ fontFamily: "Poppins" }} className="text-[14px] font-[600]">
                Balance
              </span>
              <span style={{ fontFamily: "Poppins" }} className="text-[18px] font-[700]">
                ₹ 98,857.00
              </span>
              <BadgePill>Active Plan</BadgePill>
            </div>

            <button
              type="button"
              style={{ fontFamily: "Poppins" }}
              className={cx(
                "rounded-[999px] px-[14px] py-[10px]",
                "bg-[rgba(65,191,184,1)] text-white",
                "shadow-[0px_13px_28px_rgba(0,0,0,0.10),inset_6px_7px_6px_rgba(0,0,0,0.18)]",
                "font-[700] text-[14px] cursor-pointer",
                "hover:brightness-[1.03] active:translate-y-[1px] transition"
              )}
            >
              Recharge Now
            </button>

            <div className="w-[40px] h-[40px] rounded-full grid place-items-center border border-[rgba(255,255,255,0.14)] bg-[rgba(0,0,0,0.18)] cursor-pointer">
              <img className="w-[18px] h-[18px] opacity-90" src={ProfileLogo} alt="Profile" />
            </div>
          </div>
        </header>

        {/* HERO BODY */}
        <section
          className={cx(
            "grid items-center gap-[22px]",
            "grid-cols-[1.02fr_0.98fr] max-[980px]:grid-cols-1",
            "px-[28px] pt-[26px] pb-[34px] max-[520px]:px-[16px]"
          )}
        >
          <div className="max-[980px]:text-center">
            <div className="flex items-center gap-2 max-[980px]:justify-center">
              <BadgePill>Notifications</BadgePill>
              <BadgePill>Shopify</BadgePill>
              <BadgePill>Automation</BadgePill>
            </div>

            <h1
              style={{ fontFamily: "Poppins" }}
              className={cx(
                "mt-4 m-0 font-[700] tracking-[-0.5px]",
                "text-[56px] leading-[1.06] max-[980px]:text-[42px] max-[520px]:text-[34px]"
              )}
            >
              Setup your{" "}
              <span className="underline underline-offset-[10px] decoration-[3px]">
                notifications
              </span>{" "}
              for your{" "}
              <span className="inline-flex items-center gap-[10px] italic">
                <img className="w-[40px] h-[40px] translate-y-[2px]" src={ShopifyIcon} alt="" />
                Shopify store
              </span>
            </h1>

            <p
              style={{ fontFamily: "Poppins" }}
              className="mt-4 text-[15px] max-[520px]:text-[14px] leading-[1.7] text-[rgba(255,255,255,0.70)] max-w-[620px] max-[980px]:mx-auto"
            >
              Choose your channel and quickly configure who gets notified. Cards
              can be toggled off completely, and individual recipients can be enabled per event.
            </p>
          </div>

          <div className="flex justify-center">
            {/* Responsive hero image (fixed your 1200px hard-width) */}
            <div
              className={cx(
                "relative w-full max-w-[560px]",
               
                "overflow-hidden rounded-[28px]",
                "border border-[rgba(255,255,255,0.10)]",
                "bg-[rgba(0,0,0,0.18)]"
              )}
            >
              <img
                src={HeroIcon1}
                alt=""
                className="w-full h-full object-cover [filter:drop-shadow(0_26px_45px_rgba(0,0,0,0.55))]"
              />
            </div>
          </div>
        </section>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 pt-[20px] px-[24px] pb-[22px] max-[520px]:px-[12px]">
        {/* Tabs */}
        <div
          className={cx(
            "mx-auto mb-6 flex items-center",
            "w-[360px] max-[520px]:w-full max-[520px]:max-w-[360px]",
            "h-[56px] p-[6px]",
            "rounded-[999px]",
            "bg-[rgba(255,255,255,0.92)] border border-[rgba(255,255,255,0.92)]",
            "shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
          )}
          style={{ fontFamily: "Poppins" }}
        >
          {/* WHATSAPP */}
          <button
            type="button"
            onClick={() => setActiveTab("whatsapp")}
            className={cx(
              "flex-1 h-full flex items-center gap-[10px] rounded-[999px] transition-all duration-200",
              "font-[700] text-[18px] leading-[100%] cursor-pointer",
              activeTab === "whatsapp"
                ? "bg-[#121816] text-white justify-start pl-[10px] pr-[18px]"
                : "bg-transparent text-[#121816] justify-center px-[15px]"
            )}
          >
            <span
              className={cx(
                "shrink-0 w-[42px] h-[42px] rounded-full bg-[#2DAE54] flex items-center justify-center",
                activeTab === "whatsapp" ? "-ml-[10px]" : ""
              )}
              style={{
                boxShadow:
                  "0px_13px_28px_rgba(0,0,0,0.10),inset_6px_7px_6px_rgba(0,0,0,0.2)",
              }}
            >
              <img src={WhatsAppIcon} alt="" className="w-[24px] h-[24px] object-contain" />
            </span>
            <span className="text-center">WhatsApp</span>
          </button>

          {/* SMS */}
          <button
            type="button"
            onClick={() => setActiveTab("sms")}
            className={cx(
              "flex-1 h-full flex items-center gap-[12px] rounded-[999px] transition-all duration-200",
              "font-[700] text-[18px] leading-[100%] cursor-pointer",
              activeTab === "sms"
                ? "bg-[#121816] text-white justify-start pl-[10px] pr-[18px]"
                : "bg-transparent text-[#121816] justify-center px-[15px]"
            )}
          >
            <span
              className={cx(
                "shrink-0 w-[42px] h-[42px] rounded-full flex items-center justify-center",
                activeTab === "sms" ? "bg-white -ml-[10px]" : "bg-transparent"
              )}
              style={{
                boxShadow:
                  activeTab === "sms"
                    ? "0px_13px_28px_rgba(0,0,0,0.10)"
                    : undefined,
              }}
            >
              <img src={SMSIcon} alt="" className="w-[31.58px] h-[30px] object-contain" />
            </span>
            <span className="text-center">SMS</span>
          </button>
        </div>

        {/* GRID */}
        <div className="mx-auto w-full max-w-[1600px] px-2">
          <div className="flex items-center justify-between mb-4 max-[700px]:flex-col max-[700px]:items-start max-[700px]:gap-2">
            <div>
              <div style={{ fontFamily: "Poppins" }} className="text-[18px] font-[700] text-white">
                Configure events
              </div>
              <div style={{ fontFamily: "Poppins" }} className="text-[13px] font-[500] text-[rgba(255,255,255,0.65)]">
                Showing {activeTab === "whatsapp" ? "WhatsApp" : "SMS"} notification cards
              </div>
            </div>

            <div className="flex items-center gap-2">
              <BadgePill active>Order events</BadgePill>
              <BadgePill>Delivery events</BadgePill>
            </div>
          </div>

          <div
            className={cx(
              "grid gap-[16px]",
              "grid-cols-2 max-[980px]:grid-cols-1"
            )}
          >
            {visibleTop.map((m) => (
              <NotificationCard
                key={m.id}
                model={m}
                value={cardState[m.id]}
                onChange={(next) => setOne(m.id, next)}
              />
            ))}
          </div>

          <div
            className={cx(
              "mt-[16px]",
              "grid gap-[16px]",
              "grid-cols-2 max-[980px]:grid-cols-1"
            )}
          >
            {visibleBottom.map((m) => (
              <NotificationCard
                key={m.id}
                model={m}
                value={cardState[m.id]}
                onChange={(next) => setOne(m.id, next)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer
        className={cx(
          "relative z-10 mx-auto mt-[18px] mb-[18px]",
          "text-center",
          "text-[14px] leading-[1.2] text-[rgba(196,196,196,1)]"
        )}
        style={{ fontFamily: "Poppins" }}
      >
        Copyright © 2025. Netsight. All Rights Reserved.
      </footer>
    </div>
  );
};

export default NotificationsDashboard;


// Good day, 
// Please find below a summary of {{StoreName}}’s business performance for {{PreviousDate}}.

// Business Overview:-

// Total revenue of {{Revenue}} was generated from {{Orders}} orders, resulting in an Average Order Value (AOV) of {{AOV}}. Compared to the previous day, revenue changed by {{RevenueChange}} and order volume by {{OrdersChange}}.

// Marketing and  Growth Efficiency:-

// {{Fb_ROAS}}

// {{GoogleAds_ROAS}}  

// {{CAC}} 

// {{CM}}

// Key Movements vs Prior Day

// Positive Indicators:-

// {{Metric1}} improved by {{Change1}} 
// {{Metric2}} improved by {{Change2}} 

// Areas Requiring Attention:-

// {{Metric3}} declined by {{Change3}} 
// {{Metric4}} declined by {{Change4}} 

// Regards,
// Netsights.ai