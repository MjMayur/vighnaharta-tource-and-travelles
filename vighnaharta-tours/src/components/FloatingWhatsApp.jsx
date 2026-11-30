import { FaWhatsapp } from "react-icons/fa6";
import { wa } from "../data";

export default function FloatingWhatsApp() {
  return <a className="float" target="_blank" rel="noopener noreferrer" href={wa()} aria-label="Chat on WhatsApp"><FaWhatsapp /></a>;
}
