import React from "react";
import "./AppDownload.css";
import { assets } from "../../assets/assets";

const AppDownload = () => {
  return (
    <div className="app-download" id="app-download">
      {/* <p>
        For Better Experience Download <br />
        Udyojak App
      </p> */}
      <h3>Find the nearest Udyojak Chaha outlet!</h3>

      <div className="app-download-platforms">
        {/* YouTube Review */}
        <div className="youtube-frame">
          <iframe
            width="560"
            height="380"
            src="https://www.youtube.com/embed/Uf-wbjuqKzw?si=spDpWHHCZ4UnO8hV"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>

        {/* Google Map */}
        <div className="map-frame">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m12!1m8!1m3!1d3893407.8280905606!2d73.7420452!3d17.6427651!3m2!1i1024!2i768!4f13.1!2m1!1sudyojak%20chaha!5e0!3m2!1sen!2sin!4v1760441144714!5m2!1sen!2sin"
            width="100%"
            height="380"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default AppDownload;
