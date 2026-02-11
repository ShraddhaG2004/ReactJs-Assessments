import React from "react";
import { FaMapMarkerAlt, FaClock } from "react-icons/fa";
import package1 from "../assets/package1.jpg";
import package2 from "../assets/package2.jpg";
import package3 from "../assets/package3.jpg";
import package4 from "../assets/package4.jpg";

function Packages() {
  return (
    <section id="packages" className="packages py-5">
      <div className="container">
        <h2 className="text-center mb-5">Our Packages</h2>

        <div className="row g-4">
          <PackageCard
            img={package1}
            title="Goa Beach Tour"
            days="3 Days"
            place="Goa"
            price="₹8,999"
            desc="Beaches, nightlife and water sports."
          />

          <PackageCard
            img={package2}
            title="Manali Adventure"
            days="5 Days"
            place="Manali"
            price="₹12,999"
            desc="Snow mountains and adventure activities."
          />

          <PackageCard
            img={package3}
            title="Kerala Backwaters"
            days="4 Days"
            place="Kerala"
            price="₹10,999"
            desc="Houseboats and peaceful nature."
          />

          <PackageCard
            img={package4}
            title="Rajasthan Heritage"
            days="6 Days"
            place="Rajasthan"
            price="₹15,999"
            desc="Palaces, forts and desert safari."
          />
        </div>
      </div>
    </section>
  );
}

const PackageCard = ({ img, title, days, place, price, desc }) => (
  <div className="col-md-3">
    <div className="card clean-card h-100">
      <img src={img} className="card-img-top" alt={title} />

      <div className="card-body">
        <h5 className="card-title">{title}</h5>

        <div className="meta">
          <span>
            <FaClock /> {days}
          </span>
          <span>
            <FaMapMarkerAlt /> {place}
          </span>
        </div>

        <p className="text-muted small">{desc}</p>
      </div>

      <div className="card-footer">
        <span className="price">{price}</span>
      </div>
    </div>
  </div>
);

export default Packages;
