import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";
const Footer = () => {
  return (
    <div id="footer" className="footer">
      <div className="footer-content">
        <div className="footer-contet-left">
          {/* <img src={assets.logo}/> */}
          <p>
            {" "}
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eligendi
            non quis exercitationem culpa nesciunt nihil aut nostrum explicabo
            reprehenderit optio amet ab temporibus asperiores quasi cupiditate.
            Voluptatum ducimus voluptates volupt
          </p>
          <div className="footer-social-icons">
            <a
              href="https://www.facebook.com/people/Udyojak-Chaha/61576411130636/#"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={assets.facebook_icon} alt="Facebook" />
            </a>
            <a
              href="https://www.instagram.com/udyojakchaha/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={assets.twitter_icon} alt="Twitter" />
            </a>
            <a
              href="https://udyojakchaha.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={assets.linkedin_icon} alt="LinkedIn" />
            </a>

            {/* <img  src={assets.facebook_icon}/><img src={assets.twitter_icon}/><img src={assets.linkedin_icon}/> */}
          </div>
        </div>
        <div className="footer-contet-center">
          <h2>Company</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-contet-right">
          <h2>Gwt in touch</h2>
          <ul>
            <li>8888134315</li>
            <li>akashshirfule5@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">
        copyright 2024 @ ak.com - All right Reserved
      </p>
    </div>
  );
};

export default Footer;
