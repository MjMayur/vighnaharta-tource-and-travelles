import { FaChevronDown } from "react-icons/fa6";

export default function ShowMore({ shown, total, label, onClick }) {
  if (shown >= total) return null;
  return (
    <div className="more">
      <button className="btn gold showmore" onClick={onClick}>
        <span>Show more {label}</span><FaChevronDown className="chev" />
      </button>
      <small>Showing {shown} of {total}</small>
    </div>
  );
}
