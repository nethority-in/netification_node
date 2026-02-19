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

import NotificationCard, {
  type CardModel,
  type CardState,
} from "./NotificationsDashboard/NotificationCard";

type Channel = "whatsapp" | "sms";

function cx(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

const NotificationsDashboard = () => {
  // ✅ Base card configs (shared for row 1 and row 2)
  const baseCards: Omit<CardModel, "id">[] = useMemo(
    () => [
      {
        channel: "whatsapp",
        kind: "orderReceive",
        title: "Order Receive",
        subtitle: "We have received your order\nwith order id - 124569",
        iconActive: OrderReceiveActive,
        iconInactive: OrderReceiveInactive,
      },
      {
        channel: "whatsapp",
        kind: "orderDispatch",
        subtitle: "We have received your order\nwith order id - 124569",
        title: "Order Dispatch",
        iconActive: DeliveryActive,
        iconInactive: DeliveryInactive,
      },
      {
        channel: "sms",
        kind: "orderReceive",
        title: "Order Receive",
        subtitle: "We have received your order\nwith order id - 124569",
        iconActive: OrderReceiveActive,
        iconInactive: OrderReceiveInactive,
      },
      {
        channel: "sms",
        kind: "orderDispatch",
        title: "Order Dispatch",
        subtitle: "We have received your order\nwith order id - 124569",
        iconActive: DeliveryActive,
        iconInactive: DeliveryInactive,
      },
    ],
    []
  );

  // ✅ Row 1 and Row 2 each get unique ids so selection is per-card only
  const topRow: CardModel[] = useMemo(
    () => baseCards.map((b) => ({ ...b, id: `row1-${b.channel}-${b.kind}` })),
    [baseCards]
  );
  const bottomRow: CardModel[] = useMemo(
    () => baseCards.map((b) => ({ ...b, id: `row2-${b.channel}-${b.kind}` })),
    [baseCards]
  );

  // ✅ Default states: one card per slot (8 unique cards)
  const [cardState, setCardState] = useState<Record<string, CardState>>({
    "row1-whatsapp-orderReceive": {
      enabled: true,
      sendToCustomer: true,
      sendToStoreOwner: true,
    },
    "row1-whatsapp-orderDispatch": {
      enabled: true,
      sendToCustomer: true,
      sendToStoreOwner: true,
    },
    "row1-sms-orderReceive": {
      enabled: false,
      sendToCustomer: false,
      sendToStoreOwner: false,
    },
    "row1-sms-orderDispatch": {
      enabled: false,
      sendToCustomer: false,
      sendToStoreOwner: false,
    },
    "row2-whatsapp-orderReceive": {
      enabled: true,
      sendToCustomer: true,
      sendToStoreOwner: true,
    },
    "row2-whatsapp-orderDispatch": {
      enabled: true,
      sendToCustomer: true,
      sendToStoreOwner: true,
    },
    "row2-sms-orderReceive": {
      enabled: false,
      sendToCustomer: false,
      sendToStoreOwner: false,
    },
    "row2-sms-orderDispatch": {
      enabled: false,
      sendToCustomer: false,
      sendToStoreOwner: false,
    },
  });

  const [activeTab, setActiveTab] = useState<Channel>("whatsapp");

  const setOne = (id: string, next: CardState) =>
    setCardState((prev) => ({ ...prev, [id]: next }));

  return (
    <div className="min-h-screen bg-[#050606] text-[#f4f6f6] font-sans flex flex-col">
      {/* HERO WRAP */}
      <div
        className={cx(
          "m-[24px] max-[520px]:m-[12px]",
          "rounded-[44px] max-[520px]:rounded-[28px]",
          "overflow-hidden",
          "shadow-[0_30px_80px_rgba(0,0,0,0.55)]",
          "bg-[radial-gradient(1200px_500px_at_65%_25%,rgba(34,255,231,0.10),transparent_60%),linear-gradient(180deg,rgba(22,26,26,0.95),rgba(8,10,10,0.95)) ]"
        )}
      >
        {/* TOP BAR */}
        <header className="flex items-center justify-between px-[28px] py-[22px] max-[520px]:px-[16px] max-[520px]:py-[16px]">
          <div className="flex items-center cursor-pointer">
            <img className="h-[67px] w-[189.92px] block" src={NetSightLogo} alt="NetSight" />
          </div>

          <div className="flex items-center gap-[14px]">
            <div className="flex items-center gap-[6px] text-[12px] text-[rgba(255, 255, 255, 1)]">
              <span style={{ fontFamily: "Poppins", fontSize: "16px" }} className="font-[500]">
                Balance
              </span>
              <span style={{ fontFamily: "Poppins", fontSize: "20px" }} className="font-[700] text-[#f4f6f6]">
                ₹ 98,857.00
              </span>
            </div>

            <button
              type="button"
              style={{ fontFamily: "Poppins", fontSize: "16px" }}
              className="rounded-[150px] px-[14px] py-[8px]
             bg-[rgba(65,191,184,1)] 
             text-white 
             flex items-center justify-center
             shadow-[0px_13px_28px_rgba(0,0,0,0.1),0px_50px_50px_rgba(0,0,0,0.09),0px_114px_68px_rgba(0,0,0,0.05),0px_202px_81px_rgba(0,0,0,0.01),0px_316px_88px_rgba(0,0,0,0),inset_6px_7px_6px_rgba(0,0,0,0.2)]
             font-['Poppins'] cursor-pointer"
            >
              <span className="font-[700] text-[17px] ml-5 mr-5">Recharge Now</span>
            </button>

            <div className="w-[34px] h-[38px] rounded-full grid place-items-center border border-[rgba(255,255,255,0.14)] bg-[rgba(0,0,0,0.18)] cursor-pointer">
              <img className="w-[18px] h-[18px] opacity-90" src={ProfileLogo} alt="Profile" />
            </div>
          </div>
        </header>

        {/* HERO BODY */}
        <section
          className={cx(
            "grid items-center gap-[16px]",
            "grid-cols-[1.08fr_0.92fr] max-[880px]:grid-cols-1",
            "px-[32px] pt-[34px] pb-[44px] max-[520px]:px-[18px] max-[520px]:pt-[22px] max-[520px]:pb-[28px]"
          )}
        >
          <div>
            <h1
              style={{ fontFamily: "Poppins", fontSize: "70px" }}
              className=" m-0 text-[54px] leading-[1.08] tracking-[0.2px] max-[880px]:text-[42px] text-center"
            >
              Setup Your
              <br />
              <span
                style={{ fontFamily: "Poppins", fontSize: "70px" }}
                className="underline underline-offset-[8px] decoration-[3px]"
              >
                Notifications
              </span>{" "}
              for Your
              <br />
              <span style={{ fontFamily: "Poppins", fontSize: "70px" }} className="inline-flex items-center gap-[10px] italic">
                <img className="w-[67.84px] h-[77px] translate-y-[2px]" src={ShopifyIcon} alt="" />
                Shopify Store
              </span>
            </h1>
          </div>

          <div className=" justify-center">
            <div className="relative w-[1200px] h-[783px] overflow-hidden rounded-bl-[100px] rounded-br-[100px]">
              <img
                src={HeroIcon1}
                alt=""
                className="w-full h-full  [filter:drop-shadow(0_26px_45px_rgba(0,0,0,0.55))]"
              />
            </div>
          </div>
        </section>
      </div>

      {/* CONTENT */}
      <div className="pt-[18px] px-[24px] pb-[22px]">
        {/* Tabs */}
        <div
          className={cx(
            "mx-auto mb-6 flex items-center",
            "w-[341px] h-[54px] p-[6px]",
            "rounded-[150px]",
            "bg-[#EBEBEB] border border-[#EBEBEB]"
          )}
        >
          {/* WHATSAPP */}
          <button
            type="button"
            onClick={() => setActiveTab("whatsapp")}
            className={cx(
              "flex-1 h-full flex items-center gap-[10px] rounded-[150px] transition-colors duration-200",
              "font-['Poppins'] font-[600] text-[20px] leading-[100%] cursor-pointer",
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
                  "0px_13px_28px_rgba(0,0,0,0.1),0px_50px_50px_rgba(0,0,0,0.09),0px_114px_68px_rgba(0,0,0,0.05),0px_202px_81px_rgba(0,0,0,0.01),0px_316px_88px_rgba(0,0,0,0),inset_6px_7px_6px_rgba(0,0,0,0.2)",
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
              "flex-1 h-full flex items-center gap-[12px] rounded-[150px] transition-colors duration-200",
              "font-['Poppins'] font-[600] text-[20px] leading-[100%] cursor-pointer",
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
                    ? "0px_13px_28px_rgba(0,0,0,0.1),0px_50px_50px_rgba(0,0,0,0.09),0px_114px_68px_rgba(0,0,0,0.05),0px_202px_81px_rgba(0,0,0,0.01),0px_316px_88px_rgba(0,0,0,0)"
                    : undefined,
              }}
            >
              <img src={SMSIcon} alt="" className="w-[31.58px] h-[30px] object-contain" />
            </span>

            <span className="text-center">SMS</span>
          </button>
        </div>

        {/* Top Row */}
        <div
          className={cx(
            "mx-auto w-full max-w-[1600px] px-4",
            "grid gap-[18px]",
            "grid-cols-4 max-[1200px]:grid-cols-2 max-[520px]:grid-cols-1"
          )}
        >
          {topRow.map((m) => (
            <NotificationCard
              key={m.id}
              model={m}
              value={cardState[m.id]}
              onChange={(next) => setOne(m.id, next)}
            />
          ))}
        </div>

        {/* Bottom Row */}
        <div
          className={cx(
            "mx-auto mt-[18px] w-full max-w-[1600px] px-4",
            "grid gap-[18px]",
            "grid-cols-4 max-[1200px]:grid-cols-2 max-[520px]:grid-cols-1"
          )}
        >
          {bottomRow.map((m) => (
            <NotificationCard
              key={m.id}
              model={m}
              value={cardState[m.id]}
              onChange={(next) => setOne(m.id, next)}
            />
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="w-[380px] h-[24px] mx-auto text-center font-['Poppins'] font-[500] text-[16px] leading-[100%] text-[rgba(196,196,196,1)] mt-[18px] mb-[18px]">
        Copyright © 2025. Netsight. All Rights Reserved.
      </footer>
    </div>
  );
};

export default NotificationsDashboard;
