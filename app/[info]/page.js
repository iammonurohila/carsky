import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  CarFront,
  ShoppingBag,
  CalendarCheck,
} from "lucide-react";
import Store from "../store";
import { pages } from "../help";
import { address } from "../data";
const copy = {
  "about-us": [
    "Car Sky Auto Services is the Noida workshop of AGA Car Sky Pvt Ltd. We bring routine servicing, vehicle repairs, detailing and car care products together in Sector 121.",
    [
      "Start with what you notice",
      "If the AC feels weak in traffic, tell us when it happens. If a door has a dent, tell us which panel is affected. These details help us narrow down the inspection before you choose a replacement or a repair.",
    ],
    [
      "Know what the estimate covers",
      "Our package pages separate labour, checks and included parts from work that needs a separate quote. Compare the periodic service plans with your last invoice and the service schedule for your model.",
    ],
    [
      "Care between visits",
      "Pick up shampoo, microfibre towels or tyre care supplies when you collect your car. For separate orders, request delivery in Noida and confirm the delivery charge with the workshop.",
    ],
  ],
  "contact-us": [
    "Call the workshop to check a slot, email us about an existing order or get directions to Sector 121.",
    [
      "For a service estimate",
      "Tell us the make, model, year and fuel type, along with the issue you noticed. For bodywork, a photo of the affected panel can help. Please confirm a time before travelling.",
    ],
    [
      "For an order or booking",
      "Keep your CS reference and booking mobile number handy. If you need to move a visit, include your preferred new date and time. You can also use My bookings to check the latest status.",
    ],
    [
      "For a complaint or refund",
      "Use the email link below to describe what happened and what would resolve it. Include the invoice number if available. Never send passwords, OTPs, UPI PINs or complete card details.",
    ],
  ],
  faqs: [
    "Quick answers about workshop appointments, product orders and payment.",
    [
      "Does a booking reference guarantee a time?",
      "A CS reference means we received the request. Pending requests still need workshop confirmation. Check My bookings with the reference and the mobile number you used.",
    ],
    [
      "Can I book a service and buy products together?",
      "Yes. Add both to the cart, choose a workshop time for your car and select pickup or Noida delivery for the products.",
    ],
    [
      "Which maintenance package should I choose?",
      "Basic covers an oil and filter change. Standard adds air filtration and checks for brakes and battery. Comprehensive adds more checks and wheel care. Check your vehicle handbook before choosing.",
    ],
    [
      "How do I change my appointment?",
      "Call or email with your reference and preferred date. Check that the workshop has accepted the new time before visiting.",
    ],
    [
      "Can I pay online now?",
      "Checkout saves your preference and collects no payment. Ask the workshop to confirm payment arrangements once the estimate is agreed.",
    ],
    [
      "Can you collect my vehicle?",
      "Services are booked at our Noida workshop. Ask about vehicle collection availability and charges before booking. The delivery choice at checkout covers products only.",
    ],
    [
      "How do I get a tax invoice?",
      "Ask the workshop for your final invoice when you pay. The printable booking estimate lists the requested items and proposed price.",
    ],
    [
      "Does my repair carry a warranty?",
      "Coverage depends on the part and work performed. Ask for the applicable written terms, start date and exclusions before approving the work.",
    ],
  ],
  "terms-and-conditions": [
    "These terms cover service requests and product orders made with AGA Car Sky Pvt Ltd through Car Sky Auto Services.",
    [
      "Booking and authorisation",
      "Submit accurate contact and vehicle details. You must have permission to approve work on the vehicle. A reference records a request. The workshop confirms availability, scope and timing separately.",
    ],
    [
      "Estimates and additional work",
      "Prices are in Indian rupees. The booking estimate includes the tax shown on it. Vehicle variant, parts, condition and the inspection findings may affect the final quote. Review any diagnostic charge, delivery fee and changes to the quote before authorising work.",
    ],
    [
      "Vehicle handover",
      "Remove valuables and point out existing damage, warning lights and prior repairs. Agree on the work, parts and expected collection time. Inspect the vehicle and review the itemised bill at collection.",
    ],
    [
      "Products and fitment",
      "Confirm the variant, size, quantity, finish and compatibility of parts or films before ordering. A product purchase includes installation only when expressly listed in the agreed scope.",
    ],
    [
      "Payments and invoices",
      "Submitting a request does not debit your account. Pay using the method agreed with the workshop. Keep the final invoice and payment record for support, returns and warranty enquiries.",
    ],
    [
      "Warranty and concerns",
      "Check any written parts or labour warranty for coverage and exclusions. Report problems with the work or item to the workshop using the contact details below. Our cancellation and refund policy explains the review process. Nothing here limits rights available under applicable Indian law.",
    ],
  ],
  "refund-policy": [
    "To change a visit, cancel an order or report a problem, contact the workshop with your booking reference. There is no payment at website checkout.",
    [
      "Cancel or reschedule a visit",
      "Call or email as soon as your plans change. Include your preferred replacement slot if needed. Ask for confirmation of the change. An unpaid request has no payment to reverse.",
    ],
    [
      "If work has already begun",
      "Ask the workshop to pause further work and review what you approved. Request a breakdown of completed work, parts already fitted and any advance paid. Report any work you did not approve separately.",
    ],
    [
      "Product cancellations and returns",
      "Before dispatch, contact us to check whether the order can be stopped. For a wrong, damaged, defective or misdescribed item, keep the packaging if available and share the order details and photos where practical. Ask for return or collection instructions before sending anything back.",
    ],
    [
      "Service problems and missed delivery",
      "If a service falls short of the agreed scope or delivery is late, share the invoice, expected date and the problem. You can request correction, replacement or a refund as applicable. If we cannot fulfil a prepaid order, contact us to arrange a refund for the unfulfilled portion.",
    ],
    [
      "Refund amount and timing",
      "For a duplicate or incorrect payment, provide the amount, date and payment reference. Ask us to confirm the eligible amount, refund method and expected credit date in writing. Bank processing times vary. If a credit is overdue, follow up with the refund reference. Your statutory consumer rights remain unaffected.",
    ],
  ],
  "privacy-policy": [
    "AGA Car Sky Pvt Ltd uses the information you provide to manage workshop visits, orders and support requests.",
    [
      "Details you provide",
      "A request includes your name, mobile number, selected items and payment preference. For services we also collect vehicle details and a preferred date and time. Home delivery requires an address and PIN code. Emails may contain information and photos you choose to send.",
    ],
    [
      "How we use it",
      "We use these details to review requests, contact you, arrange appointments or deliveries and respond to concerns. You can retrieve a booking with its reference and mobile number. Keep both private.",
    ],
    [
      "Storage in your browser",
      "The cart uses local storage so it can survive a reload. This tab can also retain vehicle details, mobile number and recent requests in session storage. On a shared device, clear site data after use. Clearing browser data does not cancel an order.",
    ],
    [
      "Hosting and third parties",
      "Vercel hosts the website and provides private booking storage. Relevant contact and delivery details may be shared with staff and delivery providers who fulfil a request. Google Maps and your email provider handle information under their own policies when you open those links.",
    ],
    [
      "Retention and your choices",
      "Booking records remain on the server after you close the tab. Contact us to ask about access, correction, deletion or withdrawal of consent. We may need to verify your identity and retain records for billing, disputes or legal obligations. Withdrawing details needed for a pending order may affect fulfilment.",
    ],
  ],
  "delivery-policy": [
    "Choose workshop pickup or request home delivery for products in Noida. Vehicle services take place at the workshop.",
    [
      "Check your address",
      "Enter your house or flat number, sector and PIN code at checkout. The workshop checks stock and confirms whether your address is serviceable. A PIN accepted by the form does not guarantee delivery.",
    ],
    [
      "Charges and timing",
      "Confirm the delivery fee, total payable, payment method and expected delivery window with the workshop before dispatch. A service appointment time does not set the delivery time.",
    ],
    [
      "Collect from Sector 121",
      "Confirm that the items are ready before travelling. Bring the booking reference and check the product, quantity and condition at handover.",
    ],
    [
      "Address changes or delivery issues",
      "Call with the reference as soon as possible if the address changes. If a package arrives damaged or incomplete, keep the packaging where possible and contact us for help with a return or replacement.",
    ],
  ],
  "offer-terms": [
    "Use this guide when a Car Sky offer is advertised. This page does not activate a discount.",
    [
      "Eligibility",
      "Check the named service, product, model, dates and location on the offer. A package price applies to the listed work and quantities. Ask whether optional parts or delivery charges qualify.",
    ],
    [
      "Confirm the price",
      "Share the offer with the workshop before agreeing to the estimate. Ask whether it can be combined with another promotion and verify the final amount on the quote.",
    ],
    [
      "Changes and returns",
      "If the booking changes, confirm whether the offer still applies. For a return or refund, keep the offer details and invoice so the workshop can review the amount actually paid.",
    ],
  ],
};
export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(pages).map((info) => ({ info }));
export async function generateMetadata({ params }) {
  const { info } = await params;
  if (!Object.hasOwn(pages, info)) notFound();
  return {
    title: pages[info] + " | Car Sky Auto Services, Noida",
    description: copy[info][0],
  };
}
const email = "carskyaga@gmail.com";
export default async function Page({ params }) {
  const { info } = await params;
  if (!Object.hasOwn(pages, info)) notFound();
  const [lead, ...rows] = copy[info];
  const about = info === "about-us",
    contact = info === "contact-us",
    faq = info === "faqs";
  return (
    <Store>
      <main className="infoPage">
        <div className="infoHero">
          <div>
            <div>
              <small>Car Sky Auto Services · Noida</small>
              <h1>{pages[info]}</h1>
              <p>{lead}</p>
              {(about || contact) && (
                <div className="actions">
                  <a href={about ? "/services" : "tel:+918178057704"}>
                    {about ? "Explore services" : "Call workshop"}{" "}
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              )}
            </div>
            <img
              src={about ? "/10.webp" : contact ? "/20.webp" : "/4.webp"}
              alt=""
            />
          </div>
        </div>
        <section className="infoGrid">
          <div className="infoMenu">
            {Object.entries(pages).map(([path, label]) => (
              <a
                key={path}
                href={"/" + path}
                aria-current={info === path ? "page" : undefined}
              >
                {label}
                <ChevronRight size={16} />
              </a>
            ))}
          </div>
          <div className="infoText">
            {contact && (
              <div className="contactLinks">
                <a href="tel:+918178057704">
                  <Phone />
                  +91 81780 57704
                </a>
                <a href={"mailto:" + email}>
                  <Mail />
                  {email}
                </a>
                <a
                  href={
                    "https://www.google.com/maps/dir/?api=1&destination=" +
                    encodeURIComponent(address)
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin />
                  <span>
                    {address}
                    <br />
                    <b>Get directions ↗</b>
                  </span>
                </a>
              </div>
            )}
            {!about && !contact && !faq && (
              <small>Updated 14 December 2026</small>
            )}
            {rows.map(([title, body], i) => {
              const Icon = [CarFront, CalendarCheck, ShoppingBag][i];
              return faq ? (
                <details key={title} open={i === 0}>
                  <summary>{title}</summary>
                  <p>{body}</p>
                </details>
              ) : (
                <div key={title} className="infoBlock">
                  <h2>
                    {about && <Icon />}
                    {title}
                  </h2>
                  <p>{body}</p>
                </div>
              );
            })}
            <div className="helpBox">
              <h2>
                {about
                  ? "Visit our Noida workshop"
                  : "Customer support & complaints"}
              </h2>
              <p>
                {about
                  ? address
                  : "Contact AGA Car Sky Pvt Ltd. Include your booking reference if you have one."}
              </p>
              <a
                href={
                  "mailto:" +
                  email +
                  "?subject=" +
                  encodeURIComponent("Car Sky enquiry — " + pages[info])
                }
              >
                {email} ↗
              </a>
              <a href="tel:+918178057704">+91 81780 57704</a>
            </div>
          </div>
        </section>
      </main>
    </Store>
  );
}
